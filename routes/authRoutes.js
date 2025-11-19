const express = require('express')
const router = express.Router();
const {signup, login, logout, sendOtp, verifyOtp, checkAvailability} = require("../controllers/authControllers"); 

router.post("/signup", signup);
router.post('/login', login);
router.post('/logout', logout);
router.post('/send-otp', sendOtp);
router.post("/verify-otp", verifyOtp);
router.get('/check', checkAvailability);


module.exports = router;