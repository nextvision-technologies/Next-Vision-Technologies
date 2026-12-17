import { PageHero } from "@/components/sections/PageHero";
import { PageJsonLd } from "@/components/seo/SiteJsonLd";
import { CtaBand } from "@/components/sections/Blocks";
import { TeamGrid } from "@/features/team/TeamGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/team");

export default function TeamPage() {
  return (
    <>
      <PageJsonLd path="/team" type="CollectionPage" />
      <PageHero crumbs={[{ label: "Our Team" }]} eyebrow="Our team" title="The people behind your project"
        text="A leadership team that brings together business, sales and technology, so every project has the right people from day one." />
      <section className="container-page flex flex-col gap-14 py-20 sm:py-24">
        <SectionHeading eyebrow="Leadership" title="Meet our leadership team" />
        <TeamGrid />
      </section>
      <CtaBand title="Want to join us?" text="We're hiring. See our open roles on the careers page." />
    </>
  );
}
