const { EMAIL_MESSAGES } = require("../../constant/message");
const sendEmail = require("../../helper/emailhelper");
const { sendResponse } = require("../../helper/sendResponse");
const emailSchema = require("../../schema/emailSchema");
const emailServiceSchema = require("../../schema/emailserviceSchema");
const userSchema = require("../../schema/userSchema");
const fs = require("fs").promises;
const ejs = require('ejs');
const path = require("path")

const GetEmailTemplateData = (async(req, res, next) =>{
    try {
        const {id, search} = req.query || req.params;
        if(id){
            const data  = await emailSchema.findById(id)
            return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_TEMP_GET_SUCCESS );
        }

        if(search){
            filter={
                $or: [
                    { name: { $regex: search, $options: "i" } }, 
                    {subject: { $regex: search, $options: "i" } }
                ],
            }
            const data  = await emailSchema.find(filter)
            return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_TEMP_GET_SUCCESS );
        }

        const data  = await emailSchema.find()
        return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_TEMP_GET_SUCCESS );
    } catch (error) {
        return res.status(500).send({ message: "Internal Server Error", error: error.message });   
    }
})      

const AddEmailTemplateData = (async(req, res, next) =>{
    try {
        const { description, subject, name } = req.body;

        const template = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <title><%= subject %></title>
        </head>
        <body>
            <%- description %>
        </body>
        </html>
        `;
        const renderedHtml = ejs.render(template, { subject, description });
        const filePath = path.join(__dirname, '../../emailTemplates', `${name}.ejs`);
        await fs.writeFile(filePath, renderedHtml);

        const data  = await emailSchema.create( req.body)
        return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_TEMP_CREATED_SUCCESS );
    } catch (error) {
        return res.status(500).send({ message: "Internal Server Error", error: error.message });   
    }
})      

const UpdateEmailTemplateData = (async(req, res, next) =>{
    try {
        const id  = req.params.id;
        const { name,subject, description, is_active } = req.body;

        const existingTemplate = await emailSchema.findById(id);
        if (!existingTemplate)  return sendResponse(res, 404, null, false, 'Template not found');
        
        const oldName = existingTemplate.name;
        const newName = name;
        const templatesDir = path.join(__dirname, '../../emailTemplates');
        const oldPath = path.join(templatesDir, `${oldName}.ejs`);
        const newPath = path.join(templatesDir, `${newName}.ejs`);

        if (oldName !== newName) {

            await fs.rename(oldPath, newPath);
        }

        const updatedHtml = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
            <meta charset="UTF-8" />
            <title><%= subject %></title>
            </head>
            <body>
            <%- description %>
            </body>
            </html>
            `;

        const renderedHtml = ejs.render(updatedHtml, { subject, description });
        await fs.writeFile(newPath, renderedHtml);

        const data  = await emailSchema.findByIdAndUpdate(id,  { name: name, subject:subject, description: description, is_active: is_active, updated_at: new Date() }, { new: true })
        return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_TEMP_UPDATED_SUCCESS );
    } catch (error) {
        return res.status(500).send({ message: "Internal Server Error", error: error.message });   
    }
})      

const RemoveEmailTemplate = (async(req, res, next) =>{
    try {
        const id  = req.params.id;
        const deteledfile = await emailSchema.findById(id).select("name");
        const filePath = path.join(__dirname, '../../emailTemplates', `${deteledfile?.name}.ejs`);
        if(!filePath) return sendResponse(res, 400, null, false, EMAIL_MESSAGES.EMAIL_TEMP_DELETED_ERROR );
        await fs.unlink(filePath);
        const data  = await emailSchema.findByIdAndDelete(id)
        return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_TEMP_DELETED_SUCCESS );
    } catch (error) {
        return res.status(500).send({ message: "Internal Server Error", error: error.message });   
    }
}) 

const GetEmailServiceData = (async(req, res, next) =>{
    try {
        const data  = await emailServiceSchema.find().populate('template_id', 'name subject').populate("user", "username email" )
        return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_SERVICE_GET_SUCCESS);
    } catch (error) {
        return res.status(500).send({ message: "Internal Server Error", error: error.message });   
    }
})      

const AddEmailServiceData = (async(req, res, next) =>{
    try {
        const NewTemplateData = req.body;
        const { send_to , template_id , user} = req.body;
        const tempname = await emailSchema.findById(template_id).select("name subject");
        let userIds = Array.isArray(user) ? user : [user];
        if(send_to === "all"){
            const allActiveUsers = await userSchema.find({ is_active: true }).select("_id");
            userIds = allActiveUsers.map(user => user._id);
        }
        for (const userId of userIds) {
            const userData = await userSchema.findById(userId).select("email username");
            if (userData) {
                await sendEmail(req.user, userData, tempname, {
                    userName: userData
                });
            }
        }
        const data  = await emailServiceSchema.create(NewTemplateData)
        return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_SERVICE_CREATED_SUCCESS );
    } catch (error) {
        return res.status(500).send({ message: "Internal Server Error", error: error.message });   
    }
})  

const RemoveEmailService = (async(req, res, next) =>{
    try {
        const id  = req.params.id;
        const data  = await emailServiceSchema.findByIdAndDelete(id)
        return sendResponse(res, 200, data, true, EMAIL_MESSAGES.EMAIL_SERVICE_DELETED_SUCCESS );
    } catch (error) {
        return res.status(500).send({ message: "Internal Server Error", error: error.message });   
    }
}) 


module.exports = { 
    GetEmailTemplateData,
    AddEmailTemplateData,
    UpdateEmailTemplateData,
    RemoveEmailTemplate,
    GetEmailServiceData,
    AddEmailServiceData,
    RemoveEmailService
}