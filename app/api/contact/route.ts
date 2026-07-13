import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, message } = body;

        if (!name || !email || !message) {
            return NextResponse.json({ error: "MISSING_PAYLOAD" }, { status: 400 });
        }

        // Konfigurasi transporter menggunakan Gmail SMTP
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_PASSWORD,
            },
        });

        // Format email yang akan kamu terima
        const mailOptions = {
            from: process.env.SMTP_EMAIL, // Harus emailmu sendiri agar tidak ditandai spam
            to: process.env.SMTP_EMAIL,   // Dikirim ke emailmu sendiri
            replyTo: email,               // Jika kamu klik "Reply", akan membalas ke email pengirim
            subject: `[PORTFOLIO TERMINAL] Transmission from ${name}`,
            text: `SENDER_NAME: ${name}\nSENDER_EMAIL: ${email}\n\nMESSAGE_PAYLOAD:\n${message}`,
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json({ success: true, message: "PAYLOAD_DELIVERED" }, { status: 200 });
    } catch (error) {
        console.error("Mail Error:", error);
        return NextResponse.json({ error: "TRANSMISSION_FAILED" }, { status: 500 });
    }
}