const express = require('express');
const router = express.Router();
const authRoutes = require('./login/loginRoutes');
const dashboardRoutes = require('./dashboard/dashboard');
const usersRoutes = require('./user/userRoutes');
const roleRoutes = require('./role/roleRoutes');
const cmsRoutes = require('./cms/cmsRoutes');
const customerRoutes = require('./customer/customerRoutes');
const emailRoutes = require("./email/emailRoutes")

router.use('/auth', authRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/user', usersRoutes);
router.use('/role', roleRoutes);
router.use('/cms', cmsRoutes);
router.use('/customer', customerRoutes);
router.use('/email', emailRoutes);


module.exports = router;