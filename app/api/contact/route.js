import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const sanitizeLine = (value, maxLength = 160) =>
  typeof value === "string"
    ? value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength)
    : "";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = sanitizeLine(body?.name, 100);
    const email = sanitizeLine(body?.email, 160);
    const message =
      typeof body?.message === "string" ? body.message.trim().slice(0, 2000) : "";

    const rawTrack = sanitizeLine(body?.track, 32).toLowerCase();
    const track = rawTrack === "passion" ? "passion" : "profession";
    const trackLabel = track === "passion" ? "Passion" : "Profession";

    const category =
      sanitizeLine(body?.category, 80) ||
      (track === "passion" ? "Travel & Creative" : "Web Engineering");
    const topic = sanitizeLine(body?.topic, 140);
    const timeline = sanitizeLine(body?.timeline, 60);
    const preferredReply = sanitizeLine(body?.preferredReply, 40) || "Email";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 },
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!message || message.length < 5) {
      return NextResponse.json(
        { error: "Please write a brief message (at least 5 characters)." },
        { status: 400 },
      );
    }

    const emailSubject = topic
      ? `[${trackLabel} · ${category}] ${topic} — ${name}`
      : `[${trackLabel} · ${category}] Inquiry from ${name}`;

    const plainLines = [
      `Track: ${trackLabel}`,
      `Category: ${category}`,
      `From: ${name} <${email}>`,
      topic ? `Context / Topic: ${topic}` : null,
      timeline ? `Timeline: ${timeline}` : null,
      `Preferred Reply: ${preferredReply}`,
      "",
      "Message:",
      message,
    ].filter((line) => line !== null);

    const accentColor = track === "passion" ? "#D97706" : "#C62828";
    const badgeBg = track === "passion" ? "#FEF3C7" : "#FEE2E2";
    const badgeText = track === "passion" ? "#92400E" : "#991B1B";

    const htmlBody = `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e1dc;border-radius:16px;overflow:hidden;color:#1a1a1a;">
        <div style="height:5px;background:${accentColor};"></div>
        <div style="padding:24px 28px;">
          <div style="margin-bottom:16px;">
            <span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;background:${badgeBg};color:${badgeText};">
              ${escapeHtml(trackLabel)} &bull; ${escapeHtml(category)}
            </span>
          </div>
          <h2 style="margin:0 0 18px;font-size:20px;line-height:1.3;color:#111114;">
            New Portfolio Inquiry from ${escapeHtml(name)}
          </h2>
          <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px;background:#faf8f5;border-radius:10px;overflow:hidden;">
            <tr>
              <td style="padding:10px 14px;color:#6b7280;width:130px;font-weight:600;border-bottom:1px solid #ede9e3;">Name</td>
              <td style="padding:10px 14px;color:#111114;font-weight:600;border-bottom:1px solid #ede9e3;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 14px;color:#6b7280;font-weight:600;border-bottom:1px solid #ede9e3;">Reply Email</td>
              <td style="padding:10px 14px;border-bottom:1px solid #ede9e3;">
                <a href="mailto:${escapeHtml(email)}" style="color:${accentColor};text-decoration:none;font-weight:600;">${escapeHtml(email)}</a>
              </td>
            </tr>
            ${
              topic
                ? `<tr>
                    <td style="padding:10px 14px;color:#6b7280;font-weight:600;border-bottom:1px solid #ede9e3;">${track === "passion" ? "Destination / Handle" : "Project / Company"}</td>
                    <td style="padding:10px 14px;color:#111114;border-bottom:1px solid #ede9e3;">${escapeHtml(topic)}</td>
                  </tr>`
                : ""
            }
            ${
              timeline
                ? `<tr>
                    <td style="padding:10px 14px;color:#6b7280;font-weight:600;border-bottom:1px solid #ede9e3;">Timeline</td>
                    <td style="padding:10px 14px;color:#111114;border-bottom:1px solid #ede9e3;">${escapeHtml(timeline)}</td>
                  </tr>`
                : ""
            }
            <tr>
              <td style="padding:10px 14px;color:#6b7280;font-weight:600;">Preferred Reply</td>
              <td style="padding:10px 14px;color:#111114;">${escapeHtml(preferredReply)}</td>
            </tr>
          </table>
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#6b7280;margin-bottom:8px;">
            Message
          </div>
          <div style="padding:16px;background:#faf8f5;border-left:3px solid ${accentColor};border-radius:8px;font-size:14px;line-height:1.6;color:#2d2d2d;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
      </div>
    `;

    // Delivery via Resend when credentials are configured
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "shalimarmehra@outlook.com";

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: emailSubject,
          text: plainLines.join("\n"),
          html: htmlBody,
        }),
        signal: AbortSignal.timeout(5000),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend API error:", errText);
        return NextResponse.json(
          { error: "Could not deliver email right now. Please email directly." },
          { status: 502 },
        );
      }

      return NextResponse.json({
        success: true,
        delivered: true,
        track: trackLabel,
        category,
        message: "Message sent! I'll get back to you soon.",
      });
    }

    return NextResponse.json({
      success: true,
      delivered: false,
      fallbackEmail: toEmail,
      subject: emailSubject,
      plainBody: plainLines.join("\n"),
      track: trackLabel,
      category,
      message: `Opening your email client to send directly to ${toEmail}.`,
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }
}
