const UserSupport = require("../Schema/UserSupport");
const Signup = require("../Schema/Signup"); 

const sendSupportMessage = async (req, res) => {
  try {
    const { email } = req.params;
    const { message, issueTitle, userSnapshot } = req.body;

    if (!email || !issueTitle) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    // optional: validate that email exists
    const user = await Signup.findOne({ email: email.toLowerCase() });
    if (!user) {
      console.warn("Support message from unknown user:", email);
    }

    const doc = new UserSupport({
      email,
      message: message || "",
      issueTitle,
      userSnapshot: userSnapshot || (user ? user.toObject() : {}),
    });

    await doc.save();

    res.status(201).json({ success: true, message: "Support message received", id: doc._id });
  } catch (err) {
    console.error("sendSupportMessage error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

const getSupportMessagesForUser = async (req, res) => {
  try {
    const { email } = req.params;
    if (!email) return res.status(400).json({ success: false, message: "Email required" });

    const messages = await UserSupport.find({ email: email.toLowerCase() }).sort({ createdAt: -1 });

    res.json({ success: true, messages });
  } catch (err) {
    console.error("getSupportMessagesForUser error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateResolution = async (req, res) => {
  try {
    const { id } = req.params;
    const { resolution, resolved } = req.body;

    const doc = await UserSupport.findById(id);
    if (!doc) return res.status(404).json({ success: false, message: "Not found" });

    doc.resolution = resolution || doc.resolution;
    if (typeof resolved === "boolean") doc.resolved = resolved;
    await doc.save();

    res.json({ success: true, message: "Updated", doc });
  } catch (err) {
    console.error("updateResolution error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  sendSupportMessage,
  getSupportMessagesForUser,
  updateResolution,
};
