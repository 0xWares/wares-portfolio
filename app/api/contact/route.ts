import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
  try {
    const { name, email, message, interests } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and project details are required." }, { status: 400 });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(String(email))) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      return NextResponse.json(
        { error: "Email service is not configured yet." },
        { status: 500 }
      );
    }

    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "revwares@gmail.com"],
      replyTo: String(email),
      subject: `Project enquiry from ${String(name)}`,
      text: `Name: ${name}\nEmail: ${email}\nInterested in: ${Array.isArray(interests) ? interests.join(", ") : "Not specified"}\n\nProject details:\n${message}`,
      html: `
        <h2>New portfolio enquiry</h2>
        <p><strong>Name:</strong> ${String(name)}</p>
        <p><strong>Email:</strong> ${String(email)}</p>
        <p><strong>Interested in:</strong> ${Array.isArray(interests) ? interests.join(", ") : "Not specified"}</p>
        <p><strong>Project details:</strong></p>
        <p>${String(message).replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "The message could not be sent. Please try again." }, { status: 500 });
  }
}
