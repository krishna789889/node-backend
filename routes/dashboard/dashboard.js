const express = require('express');
const router = express.Router();
const { GetDashboardData} = require("../../controller/Dashboard/dashboardController");
const { authorization, authentication } = require('../../helper/auth');
const { Enums } = require('../../constant/enum');

router.get("/",authentication,authorization(Enums.Dashboard), GetDashboardData);

module.exports = router;