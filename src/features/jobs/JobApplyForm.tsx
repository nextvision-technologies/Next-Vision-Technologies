"use client";

// Job application form on /jobs/[slug].
// Step 1: the applicant fills in their details and attaches a CV; /api/apply emails both to the team.
// Step 2: they choose Gmail or WhatsApp to send a ready-written message, so they also have a direct chat with us.
import { useState } from "react";
import { sendGTMEvent } from "@next/third-parties/google";
import { CheckCircle2, FileText, Mail, MessageCircle, Send, Upload } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { gmailLink, whatsappLink } from "@/content/site";

type Applicant = { name: string; phone: string; email: string; gender: string; city: string; experience: string; linkedin: string; note: string };
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; applicant: Applicant; cvName: string; cvSent: boolean }
  | { kind: "error"; message: string };

const MAX_CV_MB = 4;
const field = "h-12 w-full rounded-xl border border-line bg-card px-4 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-600 focus:ring-4 focus:ring-brand-100";
const label = "flex flex-col gap-1.5 text-sm font-medium text-heading";
const track = (event: string, job: string, extra: Record<string, unknown> = {}) => {
  try { sendGTMEvent({ event, job_title: job, ...extra }); } catch { /* GTM not loaded */ }
};

function message(job: string, a: Applicant, cvName: string, cvSent: boolean) {
  return [
    "Hi Next Vision Technologies team,", "",
    `I'd like to apply for the ${job} role.`, "",
    `Name: ${a.name}`,
    `Phone / WhatsApp: ${a.phone}`,
    `Email: ${a.email}`,
    ...(a.gender ? [`Gender: ${a.gender}`] : []),
    `City: ${a.city}`,
    ...(a.experience ? [`Experience: ${a.experience}`] : []),
    ...(a.linkedin ? [`LinkedIn / portfolio: ${a.linkedin}`] : []),
    ...(a.note ? ["", a.note] : []),
    "",
    cvSent ? `I have uploaded my CV (${cvName}) on your website.` : `I am attaching my CV (${cvName}) with this message.`,
    "", "Thank you",
  ].join("\n");
}

export function JobApplyForm({ slug, title }: { slug: string; title: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [cvName, setCvName] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const cv = data.get("cv");
    if (!(cv instanceof File) || cv.size === 0) return setStatus({ kind: "error", message: "Please attach your CV." });
    if (!/\.(pdf|docx?)$/i.test(cv.name)) return setStatus({ kind: "error", message: "Your CV must be a PDF or Word file." });
    if (cv.size > MAX_CV_MB * 1024 * 1024) return setStatus({ kind: "error", message: `Your CV must be ${MAX_CV_MB} MB or smaller.` });

    const get = (k: string) => String(data.get(k) ?? "").trim();
    const applicant: Applicant = {
      name: get("name"), phone: get("phone"), email: get("email"), gender: get("gender"),
      city: get("city"), experience: get("experience"), linkedin: get("linkedin"), note: get("note"),
    };
    data.set("job", slug);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/apply", { method: "POST", body: data });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      track("job_application", title, { cv_sent: Boolean(json.cvSent) });
      setStatus({ kind: "done", applicant, cvName: cv.name, cvSent: Boolean(json.cvSent) });
      form.reset();
      setCvName("");
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.kind === "done") {
    const text = message(title, status.applicant, status.cvName, status.cvSent);
    return (
      <div className="flex flex-col gap-5 rounded-2xl border border-line bg-brand-50 p-7 sm:p-8" role="status">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-7 shrink-0 text-brand-600" aria-hidden />
          <div className="flex flex-col gap-1.5">
            <h3 className="text-xl font-bold text-heading">Thanks {status.applicant.name.split(" ")[0]}, your details are saved.</h3>
            <p className="text-muted">
              {status.cvSent
                ? "We have received your CV. Last step: send us your application on Gmail or WhatsApp, whichever you prefer."
                : "Last step: send us your application on Gmail or WhatsApp, whichever you prefer, and attach your CV there."}
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <a href={gmailLink(`Job application: ${title} - ${status.applicant.name}`, text)} target="_blank" rel="noopener noreferrer"
            onClick={() => track("job_apply_channel", title, { channel: "gmail" })}
            className={buttonClass("primary", "lg")}>
            <Mail className="size-5" aria-hidden /> Send on Gmail
          </a>
          <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer"
            onClick={() => track("job_apply_channel", title, { channel: "whatsapp" })}
            className={buttonClass("primary", "lg", "!bg-[#25D366]")}>
            <MessageCircle className="size-5" aria-hidden /> Send on WhatsApp
          </a>
        </div>
        <button type="button" className="self-start text-sm font-semibold text-brand-600" onClick={() => setStatus({ kind: "idle" })}>
          Edit or send another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className={label}>
        Full name *
        <input name="name" required autoComplete="name" className={field} placeholder="Your full name" />
      </label>
      <label className={label}>
        WhatsApp / phone *
        <input name="phone" required type="tel" autoComplete="tel" className={field} placeholder="+92 300 1234567" />
      </label>
      <label className={label}>
        Email *
        <input name="email" required type="email" autoComplete="email" className={field} placeholder="you@gmail.com" />
      </label>
      <label className={label}>
        Gender
        <select name="gender" defaultValue="" className={field}>
          <option value="">Prefer not to say</option>
          <option value="Female">Female</option>
          <option value="Male">Male</option>
        </select>
      </label>
      <label className={label}>
        Current city *
        <input name="city" required autoComplete="address-level2" className={field} placeholder="Lahore" />
      </label>
      <label className={label}>
        Experience
        <select name="experience" defaultValue="" className={field}>
          <option value="">Select</option>
          <option value="Fresher">Fresher</option>
          <option value="Less than 1 year">Less than 1 year</option>
          <option value="1-2 years">1–2 years</option>
          <option value="3-5 years">3–5 years</option>
          <option value="5+ years">5+ years</option>
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        LinkedIn / portfolio link
        <input name="linkedin" type="url" className={field} placeholder="https://www.linkedin.com/in/your-name" />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Why are you a good fit?
        <textarea name="note" rows={3} className={`${field} h-auto py-3`} placeholder="A few lines about you (optional)" />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Upload your CV * <span className="font-normal text-muted">PDF or Word, up to {MAX_CV_MB} MB</span>
        <span className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-line bg-card px-4 py-5 transition hover:border-brand-600 focus-within:border-brand-600 focus-within:ring-4 focus-within:ring-brand-100">
          {cvName ? <FileText className="size-6 shrink-0 text-brand-600" aria-hidden /> : <Upload className="size-6 shrink-0 text-brand-600" aria-hidden />}
          <span className={`[overflow-wrap:anywhere] ${cvName ? "text-heading" : "text-muted"}`}>{cvName || "Choose your CV file"}</span>
          <input name="cv" type="file" required accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only" onChange={(e) => setCvName(e.target.files?.[0]?.name ?? "")} />
        </span>
      </label>
      {/* Honeypot: hidden from people, filled in by bots */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-col gap-3 sm:col-span-2">
        <button type="submit" disabled={status.kind === "sending"} className={buttonClass("primary", "lg", "self-start disabled:opacity-60")}>
          <Send className="size-4" aria-hidden />
          {status.kind === "sending" ? "Submitting…" : "Submit application"}
        </button>
        <p className="text-sm text-muted">Next, you can send your application to us on Gmail or WhatsApp.</p>
        {status.kind === "error" && <p className="text-sm text-error" role="alert">{status.message}</p>}
      </div>
    </form>
  );
}
