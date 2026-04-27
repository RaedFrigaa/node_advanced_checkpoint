const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "YOUR_EMAIL@gmail.com",
    pass: "YOUR_APP_PASSWORD",
  },
});

const mailOptions = {
  from: "YOUR_EMAIL@gmail.com",
  to: "YOUR_EMAIL@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent from Node.js using nodemailer!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error sending email:", error);
  } else {
    console.log("Email sent successfully:", info.response);
  }
});
