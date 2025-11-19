const Signup = require("../Schema/Signup");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const twilio = require("twilio");

const signup = async (req, res) => {
  try {
    // const {
    //   name,
    //   username,
    //   phone,
    //   email,
    //   password,
    //   flat,
    //   fullAddress,
    //   coordinates,
    //   interests,
    //   occupation,
    //   company,
    //   designation,
    //   idProof,
    //   idNumber,
    //   location,
    //   isWalker,      //   added
    //   connections    //   added
    // } = req.body;

    const {
      name,
      username,
      phone,
      email,
      password,
      flat,
      fullAddress,
      coordinates,
      interests,
      occupation,
      company,
      designation,
      idProof,
      idNumber,
      location,
      isWalker,
      connections,
      walkingPace,
      ageGroup,
      genderPreference,
      conversationLevel,
      languagesSpoken
    } = req.body;


    console.log("Incoming signup data:", req.body);

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    const existingUser = await Signup.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const interestArray = interests
      ? interests.split(',').map(i => i.trim())
      : [];

    let locationData = { type: "Point", coordinates: [0, 0] };
    if (coordinates) {
      const [lat, lon] = coordinates.split(",").map(Number);
      if (!isNaN(lat) && !isNaN(lon)) {
        locationData = { type: "Point", coordinates: [lon, lat] };
      }
    }

    // const newSignup = new Signup({
    //   name,
    //   username,
    //   phone,
    //   email,
    //   password: hashedPassword,
    //   address: { flat, fullAddress, coordinates },
    //   interests: interestArray,
    //   occupation,
    //   company,
    //   designation,
    //   idProof,
    //   idNumber,
    //   location: location || locationData,
    //   isWalker: !!isWalker,             //   ensure boolean
    //   connections: connections || []    //   default [],
    // });

    const newSignup = new Signup({
      name,
      username,
      phone,
      email,
      password: hashedPassword,
      address: { flat, fullAddress, coordinates },
      interests: interestArray,
      occupation,
      company,
      designation,
      idProof,
      idNumber,
      location: location || locationData,
      isWalker: !!isWalker,
      connections: connections || [],
      walkingPace,
      ageGroup,
      genderPreference,
      conversationLevel,
      languagesSpoken
    });

    await newSignup.save();

    res.status(201).json({
      message: 'User created successfully',
      data: {
        id: newSignup._id,
        name: newSignup.name,
        email: newSignup.email,
        username: newSignup.username,
        fullAddress: newSignup.address.fullAddress,
        isWalker: newSignup.isWalker,          //   send role back
        connections: newSignup.connections     //   send connections back
      }
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    console.log("Login request received:", req.body);

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await Signup.findOne({ email });
    console.log("User found:", user ? user.email : null);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match:", isMatch);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Sign JWT
    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name },
      process.env.JWT_SECRET || "defaultsecret",
      { expiresIn: '7d' }
    );

    // Return useful user info (but not password!)
    res.status(200).json({
      message: 'Login successful',
      token,

      user: {
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        address: user.address,   //   but does this contain `fullAddress`?
        interests: user.interests,
        occupation: user.occupation,
        company: user.company,
        designation: user.designation,
        location: user.location,
        isWalker: user.isWalker,            //   include here
        connections: user.connections,       //   include here
        SOSAttachments: user.SOSAttachments,
        walkingPace: user.walkingPace,
        ageGroup: user.ageGroup,
        genderPreference: user.genderPreference,
        conversationLevel: user.conversationLevel,
        languagesSpoken: user.languagesSpoken,
      }

    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
}

const logout = (req, res) => {
  res.clearCookie('auth_token', {
    httpOnly: true,
    secure: false,
    sameSite: 'Lax'
  });
  res.status(200).json({ message: 'Logged out' });
}


//   Check availability of username, email, or phone
const checkAvailability = async (req, res) => {
  try {
    const { field, value } = req.query;

    if (!field || !value) {
      return res.status(400).json({ success: false, message: "Field and value required" });
    }

    const query = {};
    query[field] = value;

    const existing = await Signup.findOne(query);

    if (existing) {
      return res.json({ success: true, exists: true, message: `${field} already in use` });
    } else {
      return res.json({ success: true, exists: false, message: `${field} is available` });
    }
  } catch (err) {
    console.error("checkAvailability error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const verifySid = process.env.TWILIO_VERIFY_SID;


const client = twilio(accountSid, authToken);




const sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    const formattedPhone = formatPhoneNumber(phone);

    const verification = await client.verify.v2.services(verifySid)
      .verifications.create({ to: formattedPhone, channel: "sms" });

    res.json({ success: true, status: verification.status });
  } catch (err) {
    console.error("Send OTP Error:", err.message);
    res.status(400).json({ success: false, message: err.message });
  }
};

const verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    const formattedPhone = formatPhoneNumber(phone);

    const verification_check = await client.verify.v2.services(verifySid)
      .verificationChecks.create({ to: formattedPhone, code: otp });

    if (verification_check.status === "approved") {
      res.json({ success: true });
    } else {
      res.json({ success: false, message: "Invalid OTP" });
    }
  } catch (err) {
    console.error("Verify OTP Error:", err.message);
    res.status(400).json({ success: false, message: err.message });
  }
};

function formatPhoneNumber(phone) {
  let clean = phone.replace(/[^0-9]/g, "");
  if (clean.startsWith("0")) clean = clean.substring(1);
  if (clean.length !== 10) throw new Error("Invalid phone number length");
  return `+91${clean}`;
}

module.exports = { signup, login, logout, sendOtp, verifyOtp, checkAvailability }