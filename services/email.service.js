import { BrevoClient } from "@getbrevo/brevo";
import dotenv from "dotenv";


dotenv.config();

console.log("API KEY EXISTS:", !!process.env.BREVO_API_KEY)
console.log("API KEY LENGTH:", process.env.BREVO_API_KEY?.length)

const client = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY
});

export const sendResetEmail = async (email, token) => {
  try {

    const resetLink = `https://userauthenticationn.netlify.app//resetpassword/${token}`;

    const response = await client.transactionalEmails.sendTransacEmail({
      sender: {
        name: "My MERN App",
        email: process.env.BREVO_SENDER_EMAIL
      },

      to: [{ email }],

      subject: "Reset Your Password",

      htmlContent: `
        <h2>Password Reset Request</h2>
        <p>You requested to reset your password.</p>
        <p>Click the link below to reset your password:</p>

        <a href="${resetLink}">
          Reset Password
        </a>

        <p>This link is valid for a limited time.</p>
      `
    });

    console.log("brevo response",response);

    return response;

  } catch (error) {
    console.log("Email error:", error);
    throw error;
  }
};