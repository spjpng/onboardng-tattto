import { NextResponse } from "next/server";
import { Resend } from "resend";
import { bookingSchema } from "@/lib/booking";

// Fallback booking form endpoint. Only used when NEXT_PUBLIC_BOOKING_EMBED_URL is empty.
const MAX_FILES = 5;
const MAX_FILE_BYTES = 8 * 1024 * 1024;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;
  if (!apiKey || !to) {
    return NextResponse.json({ error: "Booking email is not configured." }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const fields = Object.fromEntries(
    Array.from(form.entries()).filter(([, v]) => typeof v === "string"),
  ) as Record<string, string>;
  const parsed = bookingSchema.safeParse(fields);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
  }

  const files = form
    .getAll("references")
    .filter((f): f is File => f instanceof File && f.size > 0)
    .slice(0, MAX_FILES);
  if (files.some((f) => f.size > MAX_FILE_BYTES || !f.type.startsWith("image/"))) {
    return NextResponse.json({ error: "Reference images must be images under 8 MB." }, { status: 400 });
  }
  const attachments = await Promise.all(
    files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()) })),
  );

  const d = parsed.data;
  const rows: [string, string][] = [
    ["Name", `${d.firstName} ${d.lastName}`],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Placement", d.placement],
    ["Size", d.size],
    ["Style", d.style],
    ["Preferred artist", d.artist],
    ["Preferred days", d.days],
    ["Description", d.description],
  ];
  const html = `<table>${rows
    .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v || "-")}</td></tr>`)
    .join("")}</table>`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: "Bushwick Tattoo <onboarding@resend.dev>", // TODO(jet): use a verified sender domain in Resend
    to,
    replyTo: d.email,
    subject: `Booking request: ${d.firstName} ${d.lastName}`,
    html,
    attachments,
  });
  if (error) {
    return NextResponse.json({ error: "Could not send the request." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
