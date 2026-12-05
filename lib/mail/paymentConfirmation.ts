import nodemailer from "nodemailer";

export type PaymentConfirmationMail = {
  name: string;
  email: string;
  eventName?: string;
  amount?: string;
  paymentId?: string;
  orderId?: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPaymentConfirmationContent(details: PaymentConfirmationMail) {
  const safeName = details.name?.trim() || "there";
  const eventName = details.eventName || "LLM Axis";
  const amount = details.amount || "N/A";
  const paymentId = details.paymentId || "N/A";

  const subject = "Payment Confirmation — Welcome to LLM Axis!";

  const text = [
    `Hi ${safeName},`,
    "",
    "Payment Successful!",
    "",
    "Welcome to LLM Axis!",
    "",
    "Your payment has been successfully received. We're excited to have you onboard!",
    "",
    `Program / Event: ${eventName}`,
    `Amount: ${amount}`,
    `Payment ID: ${paymentId}`,
    "",
    "What's next?",
    "Your enrollment confirmation and program-related instructions will be shared with you through your registered email address.",
    "Please keep an eye on your inbox for further updates.",
    "",
    "Need assistance?",
    "Contact us at team@llmaxis.in",
    "LLM Axis Private Limited",
    "",
    "Build With AI. Build What's Next.",
  ].join("\n");

  const html = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#1a1a1a;line-height:1.55;max-width:560px;margin:0 auto;padding:24px;">
  <div style="text-align:center;margin-bottom:20px;">
    <div style="display:inline-block;width:52px;height:52px;border-radius:999px;background:#1f9d55;color:#fff;font-size:28px;line-height:52px;">✓</div>
    <h1 style="margin:16px 0 8px;font-size:28px;color:#1f9d55;">Payment Successful!</h1>
    <p style="margin:0 0 8px;font-size:22px;font-weight:700;color:#111;">Welcome to LLM Axis!</p>
    <p style="margin:0;font-size:15px;color:#6b7280;">Your payment has been successfully received. We're excited to have you onboard!</p>
  </div>
  <hr style="border:none;border-top:1px solid #d9d9d9;margin:24px 0;" />
  <p style="margin:0 0 8px;"><strong>Hi ${escapeHtml(safeName)},</strong></p>
  <p style="margin:0 0 8px;"><strong>Program / Event:</strong> ${escapeHtml(eventName)}</p>
  <p style="margin:0 0 8px;"><strong>Amount:</strong> ${escapeHtml(amount)}</p>
  <p style="margin:0 0 20px;"><strong>Payment ID:</strong> ${escapeHtml(paymentId)}</p>
  <h2 style="margin:0 0 8px;font-size:17px;">What's next?</h2>
  <p style="margin:0 0 8px;">Your enrollment confirmation and program-related instructions will be shared with you through your registered email address.</p>
  <p style="margin:0 0 20px;">Please keep an eye on your inbox for further updates.</p>
  <h2 style="margin:0 0 8px;font-size:17px;">Need assistance?</h2>
  <p style="margin:0 0 4px;">Contact us at <a href="mailto:team@llmaxis.in" style="color:#222;text-decoration:none;">team@llmaxis.in</a></p>
  <p style="margin:0 0 24px;font-size:13px;color:#9ca3af;">LLM Axis Private Limited</p>
  <p style="margin:0;text-align:center;font-weight:700;">Build With AI. Build What's Next.</p>
</div>`.trim();

  return { subject, text, html };
}

function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "465");
  const user = process.env.SMTP_USER || process.env.SMTP_FROM || "team@llmaxis.in";
  const pass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD;

  if (!host || !pass) {
    throw new Error(
      "SMTP is not configured. Set SMTP_HOST and SMTP_PASS (and optionally SMTP_PORT / SMTP_USER).",
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });
}

export async function sendPaymentConfirmationEmail(
  details: PaymentConfirmationMail,
) {
  const to = details.email?.trim();
  if (!to) {
    throw new Error("Recipient email is required");
  }

  const fromEmail =
    process.env.SMTP_FROM || process.env.SMTP_USER || "team@llmaxis.in";
  const fromName = process.env.SMTP_FROM_NAME || "LLM Axis";
  const { subject, text, html } = buildPaymentConfirmationContent(details);
  const transporter = createTransport();

  const info = await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to,
    replyTo: fromEmail,
    subject,
    text,
    html,
  });

  return {
    success: true as const,
    messageId: info.messageId,
  };
}
