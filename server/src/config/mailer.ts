
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export async function sendInquiryNotification(
  subject: string,
  message: string
): Promise<void> {
  if (!process.env.NOTIFICATION_EMAIL) {
    throw new Error("NOTIFICATION_EMAIL is not configured.");
  }

  if (!process.env.FROM_EMAIL) {
    throw new Error("FROM_EMAIL is not configured.");
  }

  await transporter.sendMail({
    from: process.env.FROM_EMAIL,
    to: process.env.NOTIFICATION_EMAIL,
    subject: `[LOQO] ${subject}`,
    text: message
  });

  console.log("Email notification sent successfully.");
}
