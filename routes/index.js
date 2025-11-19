const express = require('express')
const router = express.Router();

const userRoutes = require('./userRoutes')
const authRoutes = require('./authRoutes');
const walksRoutes = require('./walksRoutes')
const transactionsRoutes = require('./transactionsRoutes')
const walkerEarningsRoutes = require('./walkerEarningsRoutes')
const commissions = require('./commissions')
const donationsRoutes = require('./donationsRoutes')
const userSupportRouter = require("./userSupport");

router.use('/user', userRoutes);
router.use('/auth', authRoutes);
router.use('/walks', walksRoutes)
router.use('/transactions', transactionsRoutes)
router.use('/walkerearnings', walkerEarningsRoutes)
router.use('/commissions', commissions)
router.use('/donations', donationsRoutes)
router.use('/user-support', userSupportRouter)


module.exports = router;