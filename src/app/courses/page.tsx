import Link from "next/link";
import { PageJsonLd } from "@/components/seo/SiteJsonLd";
import { ArrowRight, Award, Bot, Clock, Code, GraduationCap, Globe, Megaphone, Search, ShoppingBag, type LucideIcon } from "lucide-react";
import { courses } from "@/content/courses";
import { getService } from "@/content/services";
import { whatsappLink } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/Blocks";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/courses");

const icons: Record<string, LucideIcon> = {
  "ai-automation-course": Bot,
  "full-stack-development-course": Code,
  "seo-course": Search,
  "wordpress-course": Globe,
  "digital-marketing-meta-google-ads-course": Megaphone,
  "shopify-store-development-course": ShoppingBag,
};

export default function CoursesPage() {
  return (
    <>
      <PageJsonLd path="/courses" type="CollectionPage" />
      <PageHero crumbs={[{ label: "Courses" }]} eyebrow="Learn with us" title="Courses taught by working professionals"
        text="Hands-on training in AI, development, SEO and marketing: the same skills our team uses on client projects every day." />
      <section className="container-page grid gap-6 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-3">
        {courses.map((c) => (
          <article key={c.slug} className="group flex flex-col overflow-hidden rounded-card border border-line bg-card shadow-card transition hover:-translate-y-1 hover:shadow-lift">
            <Link href={`/courses/${c.slug}`} className="section-dark relative flex min-h-48 flex-col justify-end gap-3 overflow-hidden p-6 text-white" aria-label={c.title}>
              {(() => { const Icon = icons[c.slug] ?? GraduationCap; return (
                <>
                  <Icon aria-hidden strokeWidth={1.25} className="pointer-events-none absolute -top-4 -right-4 size-44 text-white/[0.07] transition duration-500 group-hover:scale-110 group-hover:rotate-6" />
                  <span className="solid-primary inline-flex size-14 items-center justify-center rounded-2xl text-white shadow-lift"><Icon className="size-7" aria-hidden /></span>
                </>
              ); })()}
              <span className="text-sm font-semibold text-glow-400">{c.tagline}</span>
              {c.tools && (
                <span className="flex flex-wrap gap-1.5">
                  {c.tools.slice(0, 4).map((t) => <span key={t} className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 text-xs font-medium">{t}</span>)}
                </span>
              )}
            </Link>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <h2 className="text-xl font-bold text-heading"><Link href={`/courses/${c.slug}`} className="hover:text-brand-600">{c.title}</Link></h2>
              <p className="flex-1 text-muted">{c.short}</p>
              <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden />{c.duration ?? "Live classes"}</span>
                <span className="inline-flex items-center gap-1.5"><Award className="size-4" aria-hidden />Certificate</span>
              </p>
              <p className="text-sm text-muted">Related service: <Link href={`/services/${c.service}`} className="font-semibold text-brand-600 hover:underline">{getService(c.service)?.title}</Link></p>
              <div className="mt-1 flex flex-nowrap gap-2 [&>a]:flex-1 [&>a]:whitespace-nowrap [&>a]:px-4">
                <Button href={`/courses/${c.slug}`}>Details <ArrowRight className="size-4" /></Button>
                <Button href={whatsappLink(`Hi, I'd like to join the ${c.title} course.`)} variant="secondary">Enrol now</Button>
              </div>
            </div>
          </article>
        ))}
      </section>
      <CtaBand title="Not sure which course is right for you?" text="Tell us your goal and we will suggest the best course and the current schedule." />
    </>
  );
}
