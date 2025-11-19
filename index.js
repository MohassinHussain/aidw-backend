const { config } = require('dotenv')
const express = require('express')
const mongoose = require('mongoose')

const cookieParser = require("cookie-parser");
const { Server } = require("socket.io");
const cors = require('cors');
const http = require("http");

const port = 5000


const app = express()

// app.use(cors());
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

config();

const Signup = require('./Schema/Signup');
const Chat = require('./Schema/Chat');
const Walk = require('./Schema/Walk');
const ReviewsRatings = require('./Schema/ReviewsRatings');
const WalkTransaction = require('./Schema/WalkTransactions')

const WalkerEarnings = require('./Schema/WalkerEarnings')

app.get('/', (req, res) => {
  res.send("<h1>Hi</h1>")
})

const routes = require("./routes");
app.use('/', routes);

mongoose.connect(process.env.CONNECTION_STRING)
  .then(() => {
    console.log("Connnected");

    const server = http.createServer(app);
    const io = new Server(server, {
      cors: {
        origin: '*',
        methods: ["GET", "POST", "PUT"]
      }
    });

    const UsersChat = require("./Schema/UsersChat");

    const roomIdFrom = (u1, u2) => {
      const [a, b] = [String(u1).toLowerCase(), String(u2).toLowerCase()].sort();
      return `${a}__${b}`;
    };

    const userAvailability = {};

    io.on("connection", (socket) => {
      
      socket.on("user:online", (email) => {
        socket.join(email);
        console.log("Joined room:", email);
      });

      socket.on("availability:update", async ({ email, available }) => {
        console.log("Availability update from:", email, available);

        // Fetch connections using your DB logic
        const user = await Signup.findOne({ email });
        if (!user) return;

        const connectedEmails = user.connections.map(c => c.email);

        // Notify each connection individually
        connectedEmails.forEach(connEmail => {
          io.to(connEmail).emit("availability:changed", {
            email,
            available,
          });
        });

        // Also notify the user themself
        io.to(email).emit("availability:changed", {
          email,
          available,
        });
      });


      // join room
      socket.on("join", ({ userEmail, peerEmail, roomId }) => {
        const rid = roomId || roomIdFrom(userEmail, peerEmail);
        socket.join(rid);
      });

      socket.on("leave", ({ roomId }) => {
        if (roomId) socket.leave(roomId);
      });

      // receive & persist a message
      socket.on("message:send", async ({ senderEmail, receiverEmail, text, roomId }) => {
        try {
          const conversationId = roomId || roomIdFrom(senderEmail, receiverEmail);

          const doc = await UsersChat.create({
            conversationId,
            senderEmail,
            receiverEmail,
            text,
          });

          const payload = {
            _id: doc._id,
            conversationId,
            senderEmail,
            receiverEmail,
            text: doc.text,
            createdAt: doc.createdAt,
          };

          io.to(conversationId).emit("message:new", payload);
        } catch (e) {
          console.error("socket message save error:", e);
        }
      });
    });


    server.listen(port, "0.0.0.0", () => {
      console.log("Server Listening at ", port);
    });
  })
  .catch((e) => {
    console.log(e);
  });
