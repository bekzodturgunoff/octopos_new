import type { APIRoute } from "astro";

export const prerender = false;

const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev";
const TO_EMAILS = (process.env.TO_EMAIL || "bekzodturgunoff@gmail.com")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const POST: APIRoute = async ({ request }) => {
  if (!RESEND_API_KEY) {
    return new Response(
      JSON.stringify({ success: false, error: "Server configuration error: email service not configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: { name?: string; email?: string; message?: string; type?: string };
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ success: false, error: "Invalid JSON body" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const message = String(body.message || "").trim();
  const type = body.type === "support" ? "support" : "sales";

  if (!name || !email || !message) {
    return new Response(
      JSON.stringify({ success: false, error: "All fields are required" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!isValidEmail(email)) {
    return new Response(
      JSON.stringify({ success: false, error: "Invalid email format" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (TO_EMAILS.length === 0) {
    return new Response(
      JSON.stringify({ success: false, error: "No recipients configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");
  const label = type === "support" ? "Support" : "Sales";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: TO_EMAILS,
        subject: `[Octopos Contact] ${label} inquiry from ${safeName}`,
        html: `
          <h2>${label} Inquiry</h2>
          <table style="border-collapse:collapse;width:100%;max-width:600px;">
            <tr><td style="padding:8px;font-weight:600;border:1px solid #ddd;">Name</td><td style="padding:8px;border:1px solid #ddd;">${safeName}</td></tr>
            <tr><td style="padding:8px;font-weight:600;border:1px solid #ddd;">Email</td><td style="padding:8px;border:1px solid #ddd;"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
            <tr><td style="padding:8px;font-weight:600;border:1px solid #ddd;">Type</td><td style="padding:8px;border:1px solid #ddd;">${label}</td></tr>
            <tr><td style="padding:8px;font-weight:600;border:1px solid #ddd;">Message</td><td style="padding:8px;border:1px solid #ddd;">${safeMessage}</td></tr>
          </table>
          <p style="color:#666;font-size:12px;">Sent from octopos.uz contact form</p>
        `,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      console.error("Resend API error:", res.status, errBody);
      return new Response(
        JSON.stringify({ success: false, error: "Failed to send message. Please try again later." }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return new Response(
      JSON.stringify({ success: false, error: "Network error. Please try again later." }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }
};
