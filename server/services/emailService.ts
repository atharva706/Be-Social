import nodemailer, { Transporter } from "nodemailer";
import { getPrimaryClientUrl } from "../utils/authUtils.js";

let cachedTransporter: Transporter | null = null;

const escapeHtml = (value: string): string =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const getTransporter = (): Transporter => {
    const emailUser = process.env.EMAIL_USER?.trim();
    const rawPass = (process.env.EMAIL_PASSWORD || process.env.EMAIL_PASS || "").trim();
    const host = process.env.EMAIL_HOST?.trim() || "smtp.gmail.com";
    const emailPass =
        host === "smtp.gmail.com" ? rawPass.replace(/\s+/g, "") : rawPass;

    if (!emailUser || !emailPass) {
        const err = new Error(
            "Email service is not configured. Set EMAIL_USER and EMAIL_PASSWORD environment variables."
        ) as Error & { isEmailConfigError?: boolean };
        err.isEmailConfigError = true;
        throw err;
    }

    if (!cachedTransporter) {
        const port = Number(process.env.EMAIL_PORT) || 587;

        cachedTransporter = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: {
                user: emailUser,
                pass: emailPass,
            },
        });
    }

    return cachedTransporter;
};

const getSenderAddress = (): string => {
    const emailUser = process.env.EMAIL_USER?.trim() || "";
    return process.env.EMAIL_FROM?.trim() || `"Scheduler" <${emailUser}>`;
};

const wrapEmailLayout = (title: string, bodyHtml: string): string => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 1px 3px rgba(15,23,42,0.06);">
          <tr>
            <td style="padding:28px 32px 20px;border-bottom:1px solid #f1f5f9;">
              <span style="display:inline-block;font-size:20px;font-weight:700;color:#4f46e5;letter-spacing:-0.02em;">Scheduler</span>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 32px;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;background-color:#f8fafc;border-top:1px solid #f1f5f9;font-size:12px;color:#64748b;line-height:1.5;">
              If you did not request this email, you can safely ignore it. Do not share verification codes or reset links with anyone.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

export const sendVerificationOTPEmail = async (
    to: string,
    name: string,
    otp: string
): Promise<void> => {
    const transporter = getTransporter();
    const safeName = escapeHtml(name || "there");
    const safeOtp = escapeHtml(otp);

    const html = wrapEmailLayout(
        "Verify your email address",
        `
        <h1 style="margin:0 0 12px;font-size:22px;font-weight:600;color:#0f172a;">Verify your email address</h1>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#475569;">
          Hi ${safeName},<br />
          Thanks for signing up for Scheduler. Use the 6-digit verification code below to activate your account:
        </p>
        <div style="margin:24px 0;padding:18px;background-color:#eef2ff;border:1px solid #c7d2fe;border-radius:12px;text-align:center;">
          <span style="font-size:32px;font-weight:700;letter-spacing:8px;color:#4338ca;font-family:'Courier New',Courier,monospace;">${safeOtp}</span>
        </div>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#64748b;">
          This code expires in <strong>5 minutes</strong> and can only be used once.
        </p>
        `
    );

    await transporter.sendMail({
        from: getSenderAddress(),
        to,
        subject: "Your Scheduler verification code",
        text: `Hi ${name || "there"}, your Scheduler verification code is ${otp}. It expires in 5 minutes.`,
        html,
    });
};

export const sendPasswordResetEmail = async (
    to: string,
    name: string,
    resetUrl: string
): Promise<void> => {
    const transporter = getTransporter();
    const safeName = escapeHtml(name || "there");
    const safeUrl = escapeHtml(resetUrl);

    const html = wrapEmailLayout(
        "Reset your password",
        `
        <h1 style="margin:0 0 12px;font-size:22px;font-weight:600;color:#0f172a;">Reset your password</h1>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#475569;">
          Hi ${safeName},<br />
          We received a request to reset the password for your Scheduler account. Click the button below to choose a new password:
        </p>
        <div style="margin:24px 0;text-align:center;">
          <a href="${safeUrl}" style="display:inline-block;padding:12px 28px;background-color:#4f46e5;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;border-radius:9999px;">
            Reset Password
          </a>
        </div>
        <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#64748b;">
          This link expires in <strong>15 minutes</strong> and can only be used once.
        </p>
        <p style="margin:0;font-size:12px;line-height:1.5;color:#94a3b8;word-break:break-all;">
          If the button doesn't work, copy and paste this URL into your browser:<br />
          <a href="${safeUrl}" style="color:#4f46e5;">${safeUrl}</a>
        </p>
        `
    );

    await transporter.sendMail({
        from: getSenderAddress(),
        to,
        subject: "Reset your Scheduler password",
        text: `Hi ${name || "there"}, reset your Scheduler password using this link (expires in 15 minutes): ${resetUrl}`,
        html,
    });
};

export const sendWelcomeEmail = async (to: string, name: string): Promise<void> => {
    const transporter = getTransporter();
    const safeName = escapeHtml(name || "there");
    const clientUrl = getPrimaryClientUrl();
    const safeDashboardUrl = escapeHtml(`${clientUrl}/login`);

    const html = wrapEmailLayout(
        "Welcome to Scheduler",
        `
        <h1 style="margin:0 0 12px;font-size:22px;font-weight:600;color:#0f172a;">Welcome to Scheduler!</h1>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#475569;">
          Hi ${safeName},<br />
          Your email has been verified and your account is now active. You can now sign in to connect your social accounts, schedule posts, and generate AI content.
        </p>
        <div style="margin:24px 0;text-align:center;">
          <a href="${safeDashboardUrl}" style="display:inline-block;padding:12px 28px;background-color:#4f46e5;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;border-radius:9999px;">
            Sign In to Scheduler
          </a>
        </div>
        `
    );

    await transporter.sendMail({
        from: getSenderAddress(),
        to,
        subject: "Welcome to Scheduler — your email is verified",
        text: `Hi ${name || "there"}, your email is verified and your Scheduler account is ready. Sign in at ${clientUrl}/login`,
        html,
    });
};
