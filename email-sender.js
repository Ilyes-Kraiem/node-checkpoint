const nodemailer = require("nodemailer");
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const EMAIL_TO = process.env.EMAIL_TO;
if (!EMAIL_USER || !EMAIL_PASS || !EMAIL_TO) {
  console.error("Missing env vars. Set EMAIL_USER, EMAIL_PASS, EMAIL_TO.");
  process.exit(1);
}
async function sendEmail() {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });
  const info = await transporter.sendMail({
    from: EMAIL_USER,
    to: EMAIL_TO,
    subject: "Node.js test email",
    text: "Hello from Node.js + Nodemailer!",
    html: "<h2>Hello from Node.js + Nodemailer!</h2>",
  });
  console.log("Email sent:", info.response);
}
sendEmail().catch((err) => console.error("Send failed:", err));