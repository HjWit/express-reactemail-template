import express from "express";
import { render, pretty } from "@react-email/render";
import TestEmail from "../emails/TestEmail";
import { EmailService } from "./email/EmailService";

const app = express();
const emailService = new EmailService();

app.get("/test-email", async (req, res) => {
  try {
    const html = await pretty(await render(TestEmail()));

    await emailService.send({
      from: '"Your App" <test@example.com>',
      to: "recipient@example.com",
      subject: "Welcome!",
      html,
    });

    res.send("Email processed!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating email");
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
