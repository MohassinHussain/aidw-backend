const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  senderEmail: { type: String, required: true, trim: true },
  receiverEmail: { type: String, required: true, trim: true },
  connectionStatus: {
    type: String,
    enum: ['Pending', 'Connected', 'Rejected'],
    default: 'Pending'
  },
  whoRequested: { type: String, required: true, trim: true }, // email of sender
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Chat', chatSchema);
