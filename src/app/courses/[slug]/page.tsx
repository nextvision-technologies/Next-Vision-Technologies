import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/content/courses";
import { CourseView } from "@/features/courses/CourseView";
import { PageSkeleton } from "@/components/sections/PageSkeleton";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const c = getCourse((await params).slug);
  return c ? pageMetadata(`/courses/${c.slug}`) : {};
}

// `params` is read inside <Suspense> so navigations stay instant under Cache Components.
// Every slug comes from generateStaticParams, so each page is still fully prerendered at build time.
export default function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CourseContent params={params} />
    </Suspense>
  );
}

async function CourseContent({ params }: { params: PageProps<"/courses/[slug]">["params"] }) {
  const c = getCourse((await params).slug);
  if (!c) notFound();
  return <CourseView course={c} />;
}
