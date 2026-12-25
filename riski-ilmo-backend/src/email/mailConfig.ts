import { config } from "../envconfig/config.js";

export const mailConfig = {
    senderName: config.MAILSENDER,
    senderAddress: config.MAILSENDERADDRESS,
    loginURL: config.LOGIN_URL,
};