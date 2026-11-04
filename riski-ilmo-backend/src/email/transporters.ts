import { FastifyBaseLogger } from "fastify/types/logger.js";
import nodemailer, { Transporter } from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";

//disabled mailer
const noTransporter = nodemailer.createTransport({
  jsonTransport: true,
});

// Create a transporter using SMTP
const gmailtransporter = nodemailer.createTransport({
  service: "gmail",
  // host: "smtp.example.com",
  // port: 587,
  // secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    type: "OAuth2",
    user: process.env.GOOGLE_EMAIL_SENDER,
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  },
});

// Create a transporter using SMTP (Twilio SendGrid supports SMTP, get pass from them)
const nodetransporter = nodemailer.createTransport({
  host: "smtp.example.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const mailEnabled = process.env.MAIL_ENABLED === "true";

//@ts-ignore
export const transporter: Transporter<SMTPTransport.SentMessageInfo, SMTPTransport.Options> =
  mailEnabled ? gmailtransporter : noTransporter;

export const verifyMail = async (log: FastifyBaseLogger) => {
  if (!mailEnabled) {
    log.warn('Email is disabled (MAIL_ENABLED is not "true"). No emails will be sent.');
    return;
  }
  try {
    await transporter.verify();
    log.info('Mail transporter ready');
  } catch (err) {
    log.error({ err }, 'Mail transporter verification failed');
  }
};