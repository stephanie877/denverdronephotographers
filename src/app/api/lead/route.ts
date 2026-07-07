import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const form = await req.formData();
  const payload = {
    name: String(form.get("name") || ""),
    firm: String(form.get("firm") || ""),
    email: String(form.get("email") || ""),
    address: String(form.get("address") || ""),
    notes: String(form.get("notes") || ""),
    receivedAt: new Date().toISOString(),
  };

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const LEAD_TO = process.env.LEAD_TO_EMAIL;
  const LEAD_FROM = process.env.LEAD_FROM_EMAIL || "leads@denverdronephotographers.com";

  if (RESEND_API_KEY && LEAD_TO) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: LEAD_FROM,
          to: [LEAD_TO],
          subject: `New lead: ${payload.name}${payload.firm ? " · " + payload.firm : ""}`,
          text:
            `Name: ${payload.name}\n` +
            `Firm: ${payload.firm}\n` +
            `Email: ${payload.email}\n` +
            `Property: ${payload.address}\n` +
            `Notes:\n${payload.notes}\n\n` +
            `Received: ${payload.receivedAt}`,
        }),
      });
    } catch (err) {
      console.error("Resend send failed", err);
    }
  } else {
    console.log("LEAD (no email configured):", payload);
  }

  return NextResponse.redirect(new URL("/book/thanks", req.url), { status: 303 });
}
