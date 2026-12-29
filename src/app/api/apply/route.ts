// Receives job applications from the form on /jobs/[slug] and emails them, with the CV attached, to the team.
//
// Uses the same Resend settings as /api/contact (RESEND_API_KEY, CONTACT_TO, CONTACT_FROM).
// Without RESEND_API_KEY the application is only logged and the response says cvSent: false,
// so the form asks the applicant to attach the CV in Gmail or WhatsApp instead.
import { site } from "@/content/site";
import { getJob } from "@/content/jobs";

const MAX_CV_BYTES = 4 * 1024 * 1024; // Vercel limits request bodies to 4.5 MB
const CV_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

const clean = (v: FormDataEntryValue | null, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success so they move on.
  if (clean(form.get("company_website"))) return Response.json({ ok: true, cvSent: false });

  const job = getJob(clean(form.get("job"), 120));
  const d = {
    name: clean(form.get("name"), 120),
    phone: clean(form.get("phone"), 40),
    email: clean(form.get("email"), 160),
    gender: clean(form.get("gender"), 40),
    city: clean(form.get("city"), 80),
    experience: clean(form.get("experience"), 40),
    linkedin: clean(form.get("linkedin"), 300),
    note: clean(form.get("note")),
  };

  if (!job) return Response.json({ error: "This job is no longer open." }, { status: 404 });
  if (!d.name || !d.phone || !d.email || !d.city) {
    return Response.json({ error: "Please add your name, phone, email and city." }, { status: 422 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    return Response.json({ error: "Please check your email address." }, { status: 422 });
  }

  const cv = form.get("cv");
  if (!(cv instanceof File) || cv.size === 0) return Response.json({ error: "Please attach your CV." }, { status: 422 });
  const ext = cv.name.split(".").pop()?.toLowerCase() ?? "";
  if (!CV_TYPES[ext]) return Response.json({ error: "Your CV must be a PDF or Word file." }, { status: 422 });
  if (cv.size > MAX_CV_BYTES) return Response.json({ error: "Your CV must be 4 MB or smaller." }, { status: 422 });

  const rows: [string, string][] = [
    ["Job", `${job.title} (${job.location})`],
    ["Name", d.name],
    ["WhatsApp / phone", d.phone],
    ["Email", d.email],
    ["Gender", d.gender || "—"],
    ["City", d.city],
    ["Experience", d.experience || "—"],
    ["LinkedIn / portfolio", d.linkedin || "—"],
    ["Note", d.note || "—"],
    ["CV", cv.name],
  ];
  console.info("[apply] new application", Object.fromEntries(rows));

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[apply] RESEND_API_KEY is not set, so the application was only logged.");
    return Response.json({ ok: true, cvSent: false });
  }

  const digits = d.phone.replace(/\D/g, "");
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #e4ddf0;border-radius:12px;overflow:hidden">
  <div style="background:#5b21b6;padding:18px 22px;color:#fff">
    <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;opacity:.85">${esc(site.name)} · Careers</div>
    <div style="font-size:20px;font-weight:bold;margin-top:4px">New application: ${esc(job.title)}</div>
  </div>
  <table style="width:100%;border-collapse:collapse;font-size:14px">
    ${rows.map(([k, v], i) => `<tr style="background:${i % 2 ? "#f6f1fd" : "#fff"}"><td style="padding:10px 22px;color:#5e5670;width:150px;vertical-align:top">${esc(k)}</td><td style="padding:10px 22px;color:#1f0a4d;white-space:pre-wrap">${esc(v)}</td></tr>`).join("")}
  </table>
  <div style="padding:16px 22px">
    ${digits.length >= 7 ? `<a href="https://wa.me/${digits}" style="display:inline-block;background:#25D366;color:#fff;text-decoration:none;padding:10px 16px;border-radius:999px;font-weight:bold;margin-right:8px">Reply on WhatsApp</a>` : ""}
    <a href="mailto:${esc(d.email)}" style="display:inline-block;background:#1f0a4d;color:#fff;text-decoration:none;padding:10px 16px;border-radius:999px;font-weight:bold">Reply by email</a>
  </div>
</div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || `Next Vision Website <onboarding@resend.dev>`,
        to: [process.env.CONTACT_TO || site.email],
        reply_to: d.email,
        subject: `Job application: ${job.title} - ${d.name}`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
        attachments: [{
          filename: `${d.name.replace(/[^\w-]+/g, "-").slice(0, 60) || "applicant"}-CV.${ext}`,
          content: Buffer.from(await cv.arrayBuffer()).toString("base64"),
        }],
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  } catch (err) {
    // The applicant can still send everything by Gmail or WhatsApp in the next step.
    console.error("[apply] email failed", err);
    return Response.json({ ok: true, cvSent: false });
  }
  return Response.json({ ok: true, cvSent: true });
}
