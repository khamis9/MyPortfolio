import "server-only";

// Emails a contact-form inquiry to the site owner through Resend's REST API.
// Returns true if sent. Never throws: the inquiry is already saved in
// Supabase, so a mail failure must not fail the request.
export async function sendInquiryEmail({ name, email, company, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return false;

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const oneLine = (s) => String(s).replace(/[\r\n]+/g, " ");

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New inquiry from ${oneLine(name)}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error("Resend rejected the inquiry email:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("Could not send inquiry email:", err);
    return false;
  }
}
