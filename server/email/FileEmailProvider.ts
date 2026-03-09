import fs from "fs-extra";
import { EmailProvider } from "./EmailProvider";

export class FileEmailProvider implements EmailProvider {
  async send(options: Parameters<EmailProvider["send"]>[0]): Promise<void> {
    const { from, to, subject, html } = options;

    const dir = "./test-output";
    await fs.ensureDir(dir);

    const eml = [
      `From: ${from}`,
      `To: ${to}`,
      `Subject: ${subject}`,
      `Content-Type: text/html; charset="UTF-8"`,
      "",
      html,
    ].join("\n");

    await fs.outputFile(`${dir}/email.eml`, eml);
  }
}
