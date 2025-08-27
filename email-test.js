import nodemailer from "nodemailer";

async function main() {
  // Create reusable transporter object using Gmail SMTP
  let transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // use SSL
    auth: {
      user: "your-email@gmail.com", // your Gmail
      pass: "your-app-password", // 16-character app password
    },
  });

  // Send test mail
  let info = await transporter.sendMail({
    from: '"NextAuth Test" <your-email@gmail.com>',
    to: "receiver-email@gmail.com", // test with your email
    subject: "Hello from NextAuth test",
    text: "This is a test email sent using Gmail SMTP + Nodemailer!",
    html: "<b>This is a test email sent using Gmail SMTP + Nodemailer!</b>",
  });

  console.log("Message sent: %s", info.messageId);
}

main().catch(console.error);
