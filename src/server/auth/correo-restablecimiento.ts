import { after } from "next/server";

export async function enviarCorreoDeClave(email: string, subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  try {
    const respuesta = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "CowPay <onboarding@resend.dev>",
        to: email, subject, text,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    return respuesta.ok;
  } catch {
    return false;
  }
}

export function notificarCambioDeClavePersonal(email: string) {
  return enviarCorreoDeClave(
    email,
    "Se cambió tu contraseña de CowPay",
    "Se cambió la contraseña de tu cuenta de personal y se cerraron tus sesiones abiertas. Si no esperabas este cambio, contacta al administrador de tu restaurante.",
  );
}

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
    const enviado = await enviarCorreoDeClave(email, "Restablecer contraseña de CowPay",
      `Abre este enlace para elegir una contraseña nueva:\n${url}\n\nSi no pediste este cambio, puedes ignorar el correo.`);
    if (!enviado) console.error("No se pudo enviar el correo de recuperación.");
  });
}
