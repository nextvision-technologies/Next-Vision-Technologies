import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Check, Users } from "lucide-react";
import { getJob, jobs } from "@/content/jobs";
import { emailBodies, emailLink, site } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
import { PageSkeleton } from "@/components/sections/PageSkeleton";
import { JobPostingJsonLd } from "@/components/seo/SiteJsonLd";
import { JobApplyForm } from "@/features/jobs/JobApplyForm";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/jobs/[slug]">): Promise<Metadata> {
  const j = getJob((await params).slug);
  return j ? pageMetadata(`/jobs/${j.slug}`) : {};
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-heading">{title}</h2>
      <ul className="flex flex-col gap-3">
        {items.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />{i}</li>)}
      </ul>
    </div>
  );
}

// `params` is read inside <Suspense> so navigations stay instant under Cache Components.
// Every slug comes from generateStaticParams, so each page is still fully prerendered at build time.
export default function JobPage({ params }: PageProps<"/jobs/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <JobContent params={params} />
    </Suspense>
  );
}

async function JobContent({ params }: { params: PageProps<"/jobs/[slug]">["params"] }) {
  const job = getJob((await params).slug);
  if (!job) notFound();
  return (
    <>
      <JobPostingJsonLd job={job} />
      <PageHero crumbs={[{ label: "Careers", href: "/jobs" }, { label: job.title }]} eyebrow={`${job.type} · ${job.location}`} title={job.title} text={job.summary} />
      <section className="container-page grid gap-12 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-12">
          {job.preference && (
            <p className="flex items-start gap-3 rounded-card border border-brand-400/40 bg-brand-50 p-5 font-medium text-heading">
              <Users className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />{job.preference}
            </p>
          )}
          <List title="What you'll do" items={job.responsibilities} />
          <List title="What we're looking for" items={job.requirements} />
        </div>
        <aside className="h-fit rounded-card border border-line bg-surface p-7">
          <h2 className="text-lg font-bold text-heading">How to apply</h2>
          <p className="mt-3 text-muted">Fill in the short form below and upload your CV. Then send your application to us on Gmail or WhatsApp, whichever you prefer.</p>
          <div className="mt-6 flex flex-col gap-3">
            <Button href="#apply">Apply now</Button>
            <Button href={emailLink(`Job application: ${job.title} - Next Vision Technologies`, emailBodies.job(job.title, job.location))} variant="secondary">Or email your CV</Button>
          </div>
          <p className="mt-4 text-sm text-muted">Questions? Email <strong className="text-heading [overflow-wrap:anywhere]">{site.email}</strong>. We never charge any fee for jobs.</p>
        </aside>
      </section>
      <section id="apply" className="scroll-mt-28 bg-surface py-20">
        <div className="container-page max-w-3xl">
          <h2 className="text-2xl font-bold text-heading sm:text-3xl">Apply for {job.title}</h2>
          <p className="mt-2 mb-8 text-muted">Add your details and CV. It takes about two minutes.</p>
          <JobApplyForm slug={job.slug} title={job.title} />
        </div>
      </section>
    </>
  );
}
