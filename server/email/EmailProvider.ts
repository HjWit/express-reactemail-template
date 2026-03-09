export interface EmailProvider {
  send(options: {
    from: string;
    to: string;
    subject: string;
    html: string;
  }): Promise<void>;
}
