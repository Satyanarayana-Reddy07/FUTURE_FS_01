require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || "*" })); // set FRONTEND_URL in production
app.use(express.json({ limit: "10kb" }));
app.use("/api/contact", rateLimit({ windowMs: 15 * 60 * 1000, max: 5 })); // 5 messages / 15 min / IP

const transporter = nodemailer.createTransport(
  process.env.SMTP_HOST
    ? { host: process.env.SMTP_HOST, port: 587, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } }
    : { service: "gmail", auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS } }
);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

app.get("/", (_req, res) => res.send("Portfolio API is running"));

app.post("/api/contact", async (req, res) => {
  const { name, email, message, website } = req.body || {};
  if (website) return res.json({ success: true }); // honeypot: bots fill this hidden field
  if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ error: "Name, valid email and message are required" });
  if (name.length > 100 || message.length > 3000)
    return res.status(400).json({ error: "Input too long" });

  try {
    await transporter.sendMail({
      from: `"Portfolio" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      html: `<h3>New message</h3><p><b>Name:</b> ${esc(name)}</p><p><b>Email:</b> ${esc(email)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    });
    res.json({ success: true });
  } catch (err) {
    console.error("Mail error:", err.message);
    res.status(500).json({ error: "Could not send email" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
