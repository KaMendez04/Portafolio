import { Resend } from "resend"

const resend = new Resend(import.meta.env.VITE_RESEND_API_KEY)

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 })
  }

  const { name, email, message } = await req.json()

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 })
  }

  try {
    await resend.emails.send({
      from: "Portafolio <onboarding@resend.dev>",
      to: "katheryn.mendez.quiros@est.una.ac.cr",
      replyTo: email,
      subject: `Nuevo mensaje de ${name} — Portafolio`,
      html: `
        <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #171717;">
          <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 4px;">Nuevo mensaje de contacto</h2>
          <p style="font-size: 13px; color: #737373; margin-top: 0;">Recibido desde tu portafolio</p>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;" />
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #737373; width: 100px;">Nombre</td>
              <td style="padding: 8px 0; font-weight: 500;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #737373;">Correo</td>
              <td style="padding: 8px 0; font-weight: 500;">${email}</td>
            </tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;" />
          <p style="font-size: 13px; color: #737373; margin-bottom: 6px;">Mensaje</p>
          <p style="font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 24px 0;" />
          <p style="font-size: 12px; color: #a3a3a3;">Puedes responder directamente a este correo para contactar a ${name}.</p>
        </div>
      `,
    })

    return new Response(JSON.stringify({ ok: true }), { status: 200 })
  } catch (error) {
    console.error("Resend error:", error)
    return new Response(JSON.stringify({ error: "Failed to send email" }), { status: 500 })
  }
}

export const config = {
  runtime: "edge",
}