import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendOtpEmail(email: string, code: string) {
  return resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to: email,
    subject: "Your NovaNews verification code",
    html: `
      <h2>NovaNews</h2>
      <p>Your verification code:</p>
      <h1>${code}</h1>
      <p>This code expires in 10 minutes.</p>
    `,
  });
}
