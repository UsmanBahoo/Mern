const nodeMailer = require('nodemailer');

const sendEmail = async (options) => {  
    // Create a transporter
    const transporter = nodeMailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });
    // Define email options
    const mailOptions = {
        from: process.env.SMTP_FROM_NAME + ' <' + process.env.SMTP_FROM_EMAIL + '>',
        to: options.email,
        subject: options.subject,
        html: options.html,
    };
    // Send the email
    await transporter.sendMail(mailOptions);
}
module.exports = sendEmail;