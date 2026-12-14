import { NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";
import { validateContact, escapeHtml } from "@/lib/contact";
import { rateLimit } from "@/lib/rateLimit";

// Generous cap for a form that only carries name/email/phone/message (< ~6 KB).
const MAX_BODY_BYTES = 16 * 1024;

function clientIp(req: Request): string {
    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim();
    return req.headers.get("x-real-ip") ?? "unknown";
}

// Reuse one transporter across requests (created lazily on first use) and bound
// every SMTP step with timeouts, so a hung Gmail connection can't hang the
// request / serverless function indefinitely.
let cachedTransporter: Transporter | null = null;

function getTransporter(user: string, pass: string): Transporter {
    if (!cachedTransporter) {
        cachedTransporter = nodemailer.createTransport({
            service: "gmail",
            auth: { user, pass },
            connectionTimeout: 10_000,
            greetingTimeout: 10_000,
            socketTimeout: 20_000,
        });
    }
    return cachedTransporter;
}

export async function POST(req: Request) {
    try {
        const limit = rateLimit(clientIp(req), { limit: 5, windowMs: 10 * 60 * 1000 });
        if (!limit.ok) {
            return NextResponse.json(
                { success: false, code: "rate_limit" },
                { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
            );
        }

        // Reject oversized payloads before reading / parsing the body.
        const contentLength = Number(req.headers.get("content-length") ?? 0);
        if (contentLength > MAX_BODY_BYTES) {
            return NextResponse.json({ success: false, code: "too_large" }, { status: 413 });
        }

        const body = await req.json().catch(() => null);
        const result = validateContact(body);

        if (!result.ok) {
            return NextResponse.json(
                { success: false, field: result.field, code: result.code },
                { status: 400 }
            );
        }

        const { name, email, phone, message } = result.data;

        const { EMAIL_USER, EMAIL_PASSWORD, EMAIL_RECEIVER } = process.env;

        if (!EMAIL_USER || !EMAIL_PASSWORD || !EMAIL_RECEIVER) {
            console.error("Contact form: missing EMAIL_* environment variables");
            return NextResponse.json({ success: false }, { status: 500 });
        }

        const transporter = getTransporter(EMAIL_USER, EMAIL_PASSWORD);

        await transporter.sendMail({
            from: EMAIL_USER,
            to: EMAIL_RECEIVER,
            replyTo: email,
            subject: "New Contact Form",
            html: `
                <h2>New message</h2>

                <p><b>Name:</b> ${escapeHtml(name)}</p>
                <p><b>Email:</b> ${escapeHtml(email)}</p>
                <p><b>Phone:</b> ${escapeHtml(phone)}</p>

                <p><b>Message:</b></p>
                <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
            `,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
