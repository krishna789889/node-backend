const express = require('express');
const router = express.Router();
const { GetEmailTemplateData, AddEmailTemplateData, UpdateEmailTemplateData, RemoveEmailTemplate, RemoveEmailService, AddEmailServiceData, GetEmailServiceData } = require("../../controller/Email/emailConrtroller");
const { authorization, authentication } = require('../../helper/auth');
const { Enums } = require('../../constant/enum');

router.get("/get-emailTemplate",authentication,authorization(Enums.EmailTemplete), GetEmailTemplateData);
router.post("/create-emailTemplate",authentication,authorization(Enums.EmailTemplete), AddEmailTemplateData);
router.put("/update-emailTemplate/:id",authentication,authorization(Enums.EmailTemplete), UpdateEmailTemplateData);
router.delete("/remove-emailTemplate/:id",authentication,authorization(Enums.EmailTemplete), RemoveEmailTemplate);

router.get("/get-email",authentication,authorization(Enums.EmailService), GetEmailServiceData);
router.post("/send-email",authentication,authorization(Enums.EmailService),AddEmailServiceData);
router.delete("/remove-email/:id",authentication,authorization(Enums.EmailService), RemoveEmailService);

module.exports = router;