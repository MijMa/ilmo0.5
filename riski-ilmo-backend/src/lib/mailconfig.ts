import { config } from "../envconfig/config.js";
const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.example.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: config.SMTP_USER,
    pass: config.SMTP_PASS,
  },
});