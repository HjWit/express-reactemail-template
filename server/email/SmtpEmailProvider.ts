import nodemailer, { Transporter } from "nodemailer";
import { EmailProvider } from "./EmailProvider";

export class SmtpEmailProvider implements EmailProvider {
  private transporter: Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async send({
    from,
    to,
    subject,
    html,
  }: Parameters<EmailProvider["send"]>[0]): Promise<void> {
    await this.transporter.sendMail({
      from,
      to,
      subject,
      html,
    });
  }
}
