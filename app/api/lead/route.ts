import { NextResponse } from "next/server";

// In production, hook this up to email (Resend), CRM, or WhatsApp Business API.
// For now, it logs to the server console and returns success.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, pincode, service, message } = body || {};

    if (!name || !phone || !pincode || !service) {
      return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
    }

    console.log("[NEW LEAD]", { name, phone, pincode, service, message, at: new Date().toISOString() });

    // TODO: integrate Resend / SendGrid / Zapier webhook here
    // await fetch(process.env.WEBHOOK_URL!, { method: "POST", body: JSON.stringify(body) });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
