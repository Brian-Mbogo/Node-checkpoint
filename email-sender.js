const nodemailer = require("nodemailer");
const crypto = require("crypto");

function generateRandomEmail({ domain = "example.com" } = {}) {
  const localPart = `user-${crypto.randomBytes(6).toString("hex")}`;
  return `${localPart}@${domain}`;
}

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing ${name}. Set it in your terminal before running this file.`
    );
  }
  return value;
}

async function sendEmail() {
  const user = requireEnv("EMAIL_USER"); // your Gmail address
  const pass = requireEnv("EMAIL_PASS"); // your Gmail App Password

  const to = process.env.EMAIL_TO || generateRandomEmail();
  const from = process.env.EMAIL_FROM || user;
  const subject = process.env.EMAIL_SUBJECT || "Node Test Email";
  const text = process.env.EMAIL_TEXT || "Hello from Node.js";

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass
    }
  });

  const info = await transporter.sendMail({
    from,
    to,
    subject,
    text
  });

  console.log("Sent:", info.response);
  console.log("To:", to);
}

sendEmail().catch(console.error);
