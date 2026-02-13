import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST() {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: `"Valentine App 💕" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // you receive it
      subject: "SHE SAID YES 💖💍",
      html: `
        <h2>Congratulations King 👑</h2>
        <p>She just said <b>YES</b> to your Valentine proposal 💕</p>
        <p>Time: ${new Date().toLocaleString()}</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ success: false })
  }
}