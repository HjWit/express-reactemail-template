import { EmailProvider } from "./EmailProvider";
import { FileEmailProvider } from "./FileEmailProvider";
import { SmtpEmailProvider } from "./SmtpEmailProvider";

export class EmailService {
  private provider: EmailProvider;

  constructor() {
    const mode = process.env.EMAIL_PROVIDER || "file";

    switch (mode) {
      case "smtp":
        this.provider = new SmtpEmailProvider();
        break;
      case "file":
      default:
        this.provider = new FileEmailProvider();
        break;
    }
  }

  send(options: { from: string; to: string; subject: string; html: string }) {
    return this.provider.send(options);
  }
}
