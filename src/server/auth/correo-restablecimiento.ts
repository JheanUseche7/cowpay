import { after } from "next/server";

export async function enviarCorreoRestablecimiento({
  user,
  url,
}: {
  user: { email?: string };
  url: string;
}) {
  const email = user.email;
  if (!email) return;

  after(async () => {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("Falta RESEND_API_KEY para enviar la recuperación de contraseña.");
      return;
    }

    try {
      const respuesta = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "CowPay <onboarding@resend.dev>",
          to: email,
          subject: "Restablecer contraseña de CowPay",
          text: `Abre este enlace para elegir una contraseña nueva:\n${url}\n\nSi no pediste este cambio, puedes ignorar el correo.`,
        }),
        signal: AbortSignal.timeout(15_000),
      });

      if (!respuesta.ok) {
        console.error("Resend no aceptó el correo de recuperación:", respuesta.status);
      }
    } catch {
      console.error("No se pudo contactar a Resend para enviar el correo de recuperación.");
    }
  });
}
