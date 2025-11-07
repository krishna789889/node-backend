const nodemailer = require('nodemailer');
const ejs = require('ejs');
const fs = require('fs');
const path = require('path');

const sendEmail = async (from,to,templateName, context) => {
  try {
    const transporter = nodemailer.createTransport({
      host: 'sandbox.smtp.mailtrap.io',
      port: 2525, 
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASS,
      },
    });

      const templatePath = path.join(__dirname, '../emailTemplates', `${templateName?.name}.ejs`);
      const templateStr = fs.readFileSync(templatePath, 'utf-8');
      const html = ejs.render(templateStr, context);

    const mailOptions = {
      from: from?.email, 
      to: to?.email, 
      subject: templateName?.subject,
      html,
      context
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
};

module.exports = sendEmail;
