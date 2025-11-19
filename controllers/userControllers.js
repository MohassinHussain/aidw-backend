const Chat = require("../Schema/Chat");
const Signup = require("../Schema/Signup");
const UsersChat = require("../Schema/UsersChat");


const sendConnectionRequest = async (req, res) => {
  try {
    const { senderEmail, receiverEmail } = req.body;

    if (!senderEmail || !receiverEmail) {
      return res.status(400).json({ message: "Both sender and receiver emails required" });
    }

    const sender = await Signup.findOne({ email: senderEmail });
    const receiver = await Signup.findOne({ email: receiverEmail });

    if (!sender || !receiver) {
      return res.status(404).json({ message: "Sender or Receiver not found" });
    }

    //   Update sender
    sender.connections.push({
      email: receiverEmail,
      connectionStatus: "Pending",
      youSent: true
    });

    //   Update receiver
    receiver.connections.push({
      email: senderEmail,
      connectionStatus: "Pending",
      youSent: false
    });

    await sender.save();
    await receiver.save();

    //   Add Chat record
    const chat = new Chat({
      senderEmail,
      receiverEmail,
      connectionStatus: "Pending",
      whoRequested: senderEmail
    });
    await chat.save();

    res.status(201).json({ message: "Connection request sent", chat });
  } catch (err) {
    console.error("Send Request error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const connectionsOfCurrentUser = async (req, res) => {
  try {
    const { email } = req.params;
    console.log("Fetching connections for:", email);

    const user = await Signup.findOne({ email: email.toLowerCase() });
    if (!user) {
      console.log("No user found for email:", email);
      return res.status(404).json({ message: "User not found" }
        // return res.json({ connections: [], users: [] }); //
      );
    }

    const connectedEmails = user.connections.map(c => c.email);
    const users = await Signup.find({
      email: { $in: connectedEmails, $ne: email }
    });

    res.json({ connections: user.connections, users });
  } catch (err) {
    console.error("Fetch connections error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

const updateUsersConnectionStatus = async (req, res) => {
  try {
    const { senderEmail, receiverEmail, status } = req.body;
    // status = "Connected" | "Rejected"

    if (!senderEmail || !receiverEmail || !status) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    //   Update receiver’s connections
    await Signup.updateOne(
      { email: receiverEmail, "connections.email": senderEmail },
      { $set: { "connections.$.connectionStatus": status } }
    );

    //   Update sender’s connections
    await Signup.updateOne(
      { email: senderEmail, "connections.email": receiverEmail },
      { $set: { "connections.$.connectionStatus": status } }
    );

    //   Update Chat collection too
    await Chat.updateOne(
      { senderEmail, receiverEmail },
      { $set: { connectionStatus: status } }
    );

    res.json({ message: `Connection ${status}` });
  } catch (err) {
    console.error("Update connection error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

const updateLocationOfUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullAddress, coordinates, location } = req.body;

    const updatedUser = await Signup.findByIdAndUpdate(
      id,
      {
        $set: {
          "address.fullAddress": fullAddress,
          "address.coordinates": coordinates,
          location: location
        },
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "Location updated successfully", data: updatedUser });
    console.log("Location Updated")
  } catch (err) {
    console.error("Update location error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

const getUserByEamil = async (req, res) => {
  try {
    const { email } = req.params;
    console.log("Fetching user by email:", email);

    const user = await Signup.findOne({ email }).lean();
    // console.log("Fetching user by email:", email);


    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error("Error in /user/:email:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// const updateUserById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     let updateData = { ...req.body };

//     //   Ensure isWalker is boolean
//     if (updateData.isWalker !== undefined) {
//       updateData.isWalker =
//         updateData.isWalker === true || updateData.isWalker === "true";
//     }

//     const updatedUser = await Signup.findByIdAndUpdate(id, updateData, {
//       new: true,
//       runValidators: true,
//     });

//     if (!updatedUser) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     res.json({
//       success: true,
//       message: "User updated successfully",
//       user: updatedUser,
//     });
//   } catch (err) {
//     console.error("Update user error:", err);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: err.message,
//     });
//   }
// }

const updateUserById = async (req, res) => {
  try {
    const { id } = req.params;
    let updateData = { ...req.body };

    //   Ensure correct boolean handling for isWalker
    if (updateData.isWalker !== undefined) {
      updateData.isWalker =
        updateData.isWalker === true || updateData.isWalker === "true";
    }

    //   Prevent MongoDB from replacing subdocuments incorrectly
    if (updateData.address && typeof updateData.address === "string") {
      try {
        updateData.address = JSON.parse(updateData.address);
      } catch (err) {}
    }

    const updatedUser = await Signup.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Update user error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
};


const getUserNearById = async (req, res) => {
  try {
    const user = await Signup.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // console.log(user);
    const radiusInMeters = 5000;
    const nearbyUsers = await Signup.find({
      _id: { $ne: user._id },
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: user.location.coordinates, // [long, lat]
          },
          $maxDistance: radiusInMeters,
        },
      },
    });

    res.json(nearbyUsers);
  } catch (err) {
    console.error("Error fetching nearby users:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}

const getUserChatHistoryOfUsers = async (req, res) => {
  try {
    const { user1, user2 } = req.query;
    if (!user1 || !user2) {
      return res.status(400).json({ message: "user1 and user2 are required" });
    }

    // const { default: mongoose } = await import("mongoose"); // or use already imported
    // const UsersChat = require("./Schema/UsersChat");

    const roomIdFrom = (u1, u2) => {
      const [a, b] = [String(u1).toLowerCase(), String(u2).toLowerCase()].sort();
      return `${a}__${b}`;
    };

    const conversationId = roomIdFrom(user1, user2);

    const msgs = await UsersChat
      .find({ conversationId })
      .sort({ createdAt: 1 })
      .lean();

    res.json(msgs);
  } catch (err) {
    console.error("Fetch chat history error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

const getAllUsers = async (req, res) => {
  try {
    const users = await Signup.find({}, "-password"); 
    //   fetch all users but exclude password field

    res.json(users);
  } catch (err) {
    console.error("Error fetching all users:", err);
    res.status(500).json({ message: "Server error" });
  }
}

const addSosAttachmentsList = async (req, res) => {
  try {
    const { id } = req.params;
    const { sosList } = req.body; // array of {name, phone, email}

    const updatedUser = await Signup.findByIdAndUpdate(
      id,
      { $set: { SOSAttachments: sosList } },
      { new: true }
    );

    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    res.json({ message: "SOS contacts updated", data: updatedUser.SOSAttachments });
  } catch (err) {
    console.error("Update SOS error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

const getSosAttachmentsOfAUserByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const user = await Signup.findOne({ email }).select("SOSAttachments");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ sosList: user.SOSAttachments });
  } catch (err) {
    console.error("Fetch SOS error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

const triggerSosByID = async (req, res) => {
  try {
    const { id } = req.params;
    const { contacts } = req.body; // contacts list to send SOS to
    const updatedUser = await Signup.findByIdAndUpdate(
      id,
      { $set: { sosSentTo: contacts } },
      { new: true }
    );
    res.json({ message: "SOS triggered", data: updatedUser.sosSentTo });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

module.exports = {
  sendConnectionRequest, 
  connectionsOfCurrentUser, 
  updateUsersConnectionStatus, 
  updateLocationOfUser, 
  getUserByEamil,
  updateUserById,
  getUserNearById,
  getUserChatHistoryOfUsers,
  getAllUsers,
  addSosAttachmentsList,
  getSosAttachmentsOfAUserByEmail,
  triggerSosByID
};