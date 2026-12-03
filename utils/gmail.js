const nodemailer = require('nodemailer');
let sendemail = async (email, username) => {

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // use TLS
  auth: {
    user: process.env.GMAILUSER,
    pass: process.env.GMAILPASS,
  },
});

//Compose your message  
let messageformat = ({
    from: 'kalai2007s@gmail.com', // sender address
    to: email, // list of recipients
    subject: "Account Creation", // subject line
    text: `Hi, ${username} your account has been created successfully!`, // plain text body
    html: `<b>Hi, ${username} your account has been created successfully!</b>`, // HTML body
  });
//Send the email
await transporter.sendMail(messageformat)
console.log("email sent successfully")

}

module.exports = sendemail