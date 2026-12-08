import { NextResponse } from "next/server";
import { buildWhatsAppUrl } from "@/data/company";

interface ContactRequestBody {
  name?: string;
  phone?: string;
  email?: string;
  topic?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody;
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const topic = body.topic?.trim() || "General Business Enquiry";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, Email, and Message are required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const formattedWhatsApp = [
      `Namaste Ayurco Pharma!`,
      `Enquiry Type: ${topic}`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
      `Email: ${email}`,
      subject ? `Subject: ${subject}` : null,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = buildWhatsAppUrl({
      customMessage: formattedWhatsApp,
    });

    return NextResponse.json({
      ok: true,
      whatsappUrl,
      summary: {
        name,
        topic,
        email,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
