const { DASHBOARD_MESSAGES } = require("../../constant/message");
const { sendResponse } = require("../../helper/sendResponse");
const CMS = require("../../schema/cmsSchema");
const Role = require("../../schema/roleSchema");
const User = require("../../schema/userSchema");

const GetDashboardData = (async(req, res, next) =>{
    try {
        // For month compare
        const monthNames = [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      
        const [userData, roleData, cmsData] = await Promise.all([
            User.aggregate([
              {
                $group: {
                  _id: { month: { $month: "$added_at" } },
                  count: { $sum: 1 }
                }
              }
            ]),
            Role.aggregate([
              {
                $group: {
                  _id: { month: { $month: "$added_at" } },
                  count: { $sum: 1 }
                }
              }
            ]),
            CMS.aggregate([
              {
                $group: {
                  _id: { month: { $month: "$added_at" } },
                  count: { $sum: 1 }
                }
              }
            ])
          ]);
      
          // Convert to map for fast lookup
          const userMap = Object.fromEntries(userData.map(item => [item._id.month, item.count]));
          const roleMap = Object.fromEntries(roleData.map(item => [item._id.month, item.count]));
          const cmsMap = Object.fromEntries(cmsData.map(item => [item._id.month, item.count]));
      
          // Build the final array (months 1 to 12)
          const data = Array.from({ length: 12 }, (_, i) => ({
            name: monthNames[i],
            Users: userMap[i + 1] || 0,
            Roles: roleMap[i + 1] || 0,
            CMS: cmsMap[i + 1] || 0
          }));
        
        const TotalData= [];
        const totalUserCount = await User.countDocuments();
        const totalRoleCount = await Role.countDocuments();
        const totalCMSCount = await CMS.countDocuments();

        TotalData.push(
            {
                title: 'Total Users',
                value: totalUserCount.toLocaleString(),
            },
            {
                title: 'Total Roles',
                value: totalRoleCount.toLocaleString(),
            },
            {
                title: 'Total CMS',
                value: totalCMSCount.toLocaleString(),
            }
        );

        return sendResponse(res, 200, [{data: data, TotalData: TotalData }], true, DASHBOARD_MESSAGES.DASHBOARD_GET_SUCCESS );
    } catch (error) {
        return res.status(500).send({ message: "Internal Server Error", error: error.message });   
    }
})      

module.exports = { 
    GetDashboardData,
}