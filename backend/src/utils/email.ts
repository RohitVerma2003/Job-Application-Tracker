require('dotenv').config();
import nodemailer from "nodemailer"

let transporter: any = null;

const createTransporter = async () => {
    if (transporter) return transporter;

    transporter = nodemailer.createTransport({
        host: process.env.HOST,
        port: 587,
        secure: false,
        auth: {
            user: process.env.EMAIL,
            pass: process.env.PASSWORD,
        },
        pool: true,
        maxConnections: 5,
        maxMessages: Infinity,
    });

    return transporter;
};

export const sendEmail = async (email: any, subject: string, html: string) => {
    try {
        const transport = await createTransporter();

        await transport.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: subject,
            html: html,
        });

        console.log("Email sent successfully");
    } catch (error) {
        console.error("Email not sent:", error);
    }
};

