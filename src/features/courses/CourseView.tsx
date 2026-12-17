import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, Briefcase, CalendarDays, Rocket, Check, Clock, GraduationCap, Users, Wrench } from "lucide-react";
import { courses, getCourse } from "@/content/courses";
import { getService } from "@/content/services";
import { posts, postImage } from "@/content/blog";
import { site, whatsappLink } from "@/content/site";
import type { Course } from "@/types/content";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand, Faq } from "@/components/sections/Blocks";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { formatDate } from "@/lib/format";

const link = "font-semibold text-brand-600 underline decoration-brand-600/30 underline-offset-4 hover:decoration-brand-600";

export function CourseView({ course: c }: { course: Course }) {
  const service = getService(c.service);
  const relatedPosts = c.posts.map((s) => posts.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const relatedCourses = c.related.map(getCourse).filter((x) => x !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: c.intro,
    inLanguage: "en",
    provider: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
    // Course instance: only what the owner has published (the AI course is a 3-month online course)
    hasCourseInstance: { "@type": "CourseInstance", ...(c.mode?.toLowerCase() === "online" ? { courseMode: "online" } : {}), ...(c.duration === "3 months" ? { courseWorkload: "P3M" } : {}) },
    image: `${site.url}${c.poster}`,
    url: `${site.url}/courses/${c.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero crumbs={[{ label: "Courses", href: "/courses" }, { label: c.title }]} eyebrow="Course · Internship & job ready" title={c.title} text={`${c.tagline} ${c.short}`}>
        <Button href={whatsappLink(`Hi, I'd like to join the ${c.title} course.`)} size="lg"><SocialIcon name="whatsapp" className="size-5" /> Enrol on WhatsApp</Button>
        <Button href="/contact" variant="light" size="lg">Ask a question <ArrowRight className="size-4" /></Button>
      </PageHero>

      <section aria-label="Course highlights" className="border-b border-line bg-surface">
        <ul className="container-page grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: GraduationCap, t: "Live classes", d: "Learn with an instructor" },
            { Icon: Briefcase, t: "Real projects", d: "Build a portfolio" },
            { Icon: Award, t: "Certificate", d: "Awarded on completion" },
            { Icon: Rocket, t: "Internship & job ready", d: "Skills employers look for" },
          ].map(({ Icon, t, d }) => (
            <li key={t} className="flex items-center gap-3">
              <span className="solid-primary inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-white"><Icon className="size-5" aria-hidden /></span>
              <span><span className="block font-bold text-heading">{t}</span><span className="text-sm text-muted">{d}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <div className="container-page grid gap-12 py-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
        <div className="flex min-w-0 flex-col gap-14">
          <section>
            <span className="text-xs font-semibold tracking-[0.16em] text-brand-600 uppercase">About the course</span>
            <h2 className="mt-3 text-3xl font-extrabold text-heading">What this course is about</h2>
            <p className="mt-4 text-lg leading-relaxed text-body">{c.intro}</p>
            <p className="mt-4 text-lg leading-relaxed text-body">
              The course is run by the same team behind our <Link href={`/services/${c.service}`} className={link}>{service?.title ?? "services"}</Link>, so what you learn matches the work we deliver to clients.
              Prefer to have it done for you? See our <Link href={`/services/${c.service}`} className={link}>{service?.title}</Link> service, or compare the <Link href="/pricing" className={link}>monthly packages</Link>.
            </p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-line bg-surface p-4"><dt className="flex items-center gap-2 text-xs text-muted"><Clock className="size-4" aria-hidden /> Duration</dt><dd className="mt-1 font-semibold text-heading">{c.duration ?? "Confirmed on enquiry"}</dd></div>
              <div className="rounded-2xl border border-line bg-surface p-4"><dt className="flex items-center gap-2 text-xs text-muted"><CalendarDays className="size-4" aria-hidden /> Format</dt><dd className="mt-1 font-semibold text-heading">{c.mode ?? "Live classes"}</dd></div>
              <div className="rounded-2xl border border-line bg-surface p-4"><dt className="flex items-center gap-2 text-xs text-muted"><Award className="size-4" aria-hidden /> Certificate</dt><dd className="mt-1 font-semibold text-heading">Provided</dd></div>
            </dl>
          </section>

          <section>
            <span className="text-xs font-semibold tracking-[0.16em] text-brand-600 uppercase">Syllabus</span>
            <h2 className="mt-3 text-3xl font-extrabold text-heading">What you&apos;ll learn</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.learn.map((l) => (
                <li key={l} className="flex items-start gap-3 rounded-2xl border border-line bg-card p-4">
                  <span className="solid-primary mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-white"><Check className="size-3.5" strokeWidth={3} /></span>
                  <span className="font-medium text-heading">{l}</span>
                </li>
              ))}
            </ul>
          </section>

          {c.tools && (
            <section className="section-dark relative overflow-hidden rounded-[1.75rem] p-8 text-white sm:p-10">
              <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-glow-400 uppercase"><Wrench className="size-4" /> Tools &amp; technologies</span>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {c.tools.map((t) => <li key={t} className="rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-sm font-medium">{t}</li>)}
              </ul>
            </section>
          )}

          <section className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-heading"><Users className="size-5 text-brand-600" aria-hidden /> Who it&apos;s for</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-body">
                {c.audience.map((a) => <li key={a} className="flex gap-2.5"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />{a}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-heading"><GraduationCap className="size-5 text-brand-600" aria-hidden /> What you get</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-body">
                {c.includes.map((a) => <li key={a} className="flex gap-2.5"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-glow-400" aria-hidden />{a}</li>)}
              </ul>
            </div>
          </section>

          <section className="rounded-[1.75rem] border border-line bg-surface p-8 sm:p-10">
            <span className="text-xs font-semibold tracking-[0.16em] text-brand-600 uppercase">After this course</span>
            <h2 className="mt-3 text-3xl font-extrabold text-heading">Internship ready. Job ready. Freelance ready.</h2>
            <p className="mt-4 text-lg leading-relaxed text-body">
              You finish with practical skills, real projects to show and a certificate, so you can apply for an internship or an entry-level job straight away, or start taking freelance work.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { Icon: GraduationCap, t: "Internship ready", d: "Confident to start as an intern and learn on live work." },
                { Icon: Briefcase, t: "Job ready", d: "Apply for entry-level roles with a portfolio and a certificate." },
                { Icon: Rocket, t: "Start freelancing", d: "Use your skills to take your first clients." },
              ].map(({ Icon, t, d }) => (
                <li key={t} className="rounded-2xl border border-line bg-card p-5">
                  <Icon className="size-6 text-brand-600" aria-hidden />
                  <p className="mt-3 font-bold text-heading">{t}</p>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-bold text-heading">Roles this course prepares you for</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {c.careers.map((r) => <li key={r} className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-heading">{r}</li>)}
            </ul>
            <p className="mt-5 text-sm text-muted">We prepare you with skills and projects. We cannot guarantee a job, as hiring depends on the employer and your own effort.</p>
          </section>

          <Faq items={c.faqs} title={`${c.title} questions`} />
        </div>

        <aside>
          <div className="flex flex-col gap-6 lg:sticky lg:top-28">
            <Image src={c.poster} alt={c.posterAlt} width={1086} height={1448} sizes="(min-width: 1024px) 22rem, 100vw" className="h-auto w-full rounded-2xl border border-line shadow-card" priority />
            <div className="section-dark relative overflow-hidden rounded-2xl p-6 text-white">
              <p className="font-display text-lg font-bold">Join this course</p>
              <p className="mt-1 text-sm text-white/70">Ask for the current fee, schedule and start date.</p>
              <div className="mt-4 flex flex-col gap-3">
                <Button href={whatsappLink(`Hi, I'd like to join the ${c.title} course.`)} className="w-full"><SocialIcon name="whatsapp" className="size-5" /> Enrol on WhatsApp</Button>
                <Button href="/contact" variant="light" className="w-full">Contact us</Button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {relatedPosts.length > 0 && (
        <section className="bg-surface py-16 sm:py-20">
          <div className="container-page flex flex-col gap-10">
            <SectionHeading align="left" eyebrow="Further reading" title={`Guides related to ${c.title}`} />
            <div className="grid gap-6 md:grid-cols-3">
              {relatedPosts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition hover:shadow-lift">
                  <div className="relative aspect-[16/9]"><Image src={postImage(p.slug)} alt="" fill sizes="(min-width: 768px) 24rem, 100vw" className="object-cover transition duration-500 group-hover:scale-105" /></div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <span className="text-xs font-semibold text-brand-600">{p.category}</span>
                    <h3 className="font-bold leading-snug text-heading group-hover:text-brand-600">{p.title}</h3>
                    <p className="mt-auto text-xs text-muted">{formatDate(p.date)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-page flex flex-col gap-8 py-16">
        <SectionHeading align="left" eyebrow="More courses" title="Keep learning with us" />
        <ul className="flex flex-wrap gap-2">
          {[...relatedCourses, ...courses.filter((x) => x.slug !== c.slug && !c.related.includes(x.slug))].map((x) => (
            <li key={x.slug}><Link href={`/courses/${x.slug}`} className="inline-flex rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:border-brand-600/40 hover:text-brand-600">{x.title}</Link></li>
          ))}
          <li><Link href="/courses" className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">All courses <ArrowRight className="size-4" aria-hidden /></Link></li>
        </ul>
      </section>

      <CtaBand title={`Ready to start the ${c.title}?`} text="Message us for the current fee, schedule and start date." />
    </>
  );
}
