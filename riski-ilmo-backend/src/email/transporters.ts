import { FastifyBaseLogger } from "fastify/types/logger.js";
import nodemailer, { Transporter } from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { config } from "../envconfig/config.js";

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
    user: config.GOOGLE_EMAIL_SENDER,
    clientId: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    refreshToken: config.GOOGLE_REFRESH_TOKEN,
  },
});

// Create a transporter using SMTP (Twilio SendGrid supports SMTP, get pass from them)
const nodetransporter = nodemailer.createTransport({
  host: "smtp.example.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: config.SMTP_USER,
    pass: config.SMTP_PASS,
  },
});

const mailEnabled = config.MAIL_ENABLED === "true";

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