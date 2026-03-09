import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

const baseUrl = process.env.BASE_URL || "http://localhost:3000";

export const TestEmail = () => (
  <Html>
    <Head />
    <Body style={main}>
      <Preview>Welcome! Your new account is ready to go.</Preview>
      <Container style={container}>
        <Section style={box}>
          <Img
            src={`${baseUrl}/static/logo.png`}
            width="60"
            height="60"
            alt="Company Logo"
          />
          <Hr style={hr} />

          <Text style={paragraph}>Hello</Text>

          <Text style={paragraph}>
            You can now sign in to your dashboard to explore your account,
            manage your settings, and get started with all the tools available
            to you.
          </Text>

          <Button style={button} href="https://yourapp.com/login">
            Go to Your Dashboard
          </Button>

          <Hr style={hr} />

          <Text style={paragraph}>
            If you're looking to get set up quickly, our{" "}
            <Link style={anchor} href="https://yourapp.com/docs">
              documentation
            </Link>{" "}
            is a great place to start.
          </Text>

          <Text style={paragraph}>
            When you're ready to dive deeper, you’ll find guides, tutorials, and
            helpful resources throughout your dashboard and support center.
          </Text>

          <Text style={paragraph}>
            And if you ever need help, our{" "}
            <Link style={anchor} href="https://yourapp.com/support">
              support team
            </Link>{" "}
            is here for you.
          </Text>

          <Text style={paragraph}>— The Team</Text>

          <Hr style={hr} />

          <Text style={footer}>
            Your Company, 123 Main Street, City, Country
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

export default TestEmail;

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
};

const box = {
  padding: "0 48px",
};

const hr = {
  borderColor: "#e6ebf1",
  margin: "20px 0",
};

const paragraph = {
  color: "#525f7f",
  fontSize: "16px",
  lineHeight: "24px",
  textAlign: "left" as const,
};

const anchor = {
  color: "#3366cc",
};

const button = {
  backgroundColor: "#3366cc",
  borderRadius: "5px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  width: "100%",
  padding: "10px",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
};
