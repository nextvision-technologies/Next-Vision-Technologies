import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, ConciergeBell, HeartPulse, ScanBarcode, Users, WalletCards, type LucideIcon } from "lucide-react";
import { products } from "@/content/products";
import { getService } from "@/content/services";
import { site, whatsappLink } from "@/content/site";
import { PageJsonLd } from "@/components/seo/SiteJsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand, Faq } from "@/components/sections/Blocks";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcons";

const icons: Record<string, LucideIcon> = { hr: Users, business: WalletCards, hospitality: ConciergeBell, healthcare: HeartPulse, pos: ScanBarcode };

const faqs = [
  { q: "Can the software be customised for my business?", a: "Yes. Each product is set up around your workflow, so we can add, remove or change modules, fields, reports and branding to match how you work." },
  { q: "Can you build a product that is not on this list?", a: "Yes. If you need something different, our team builds [custom software](/services/custom-software-development) from scratch, including web and mobile apps." },
  { q: "Can I see a demo before I decide?", a: "Yes. [Book a demo](/book-demo) and we will walk you through the product that fits your business and answer your questions." },
  { q: "Do you provide training and support?", a: "We help your team get started and stay available for questions after launch. Ask us for the support terms that apply to your project." },
  { q: "How much does it cost?", a: "The price depends on the product, the modules you need and the number of users or branches. [Contact us](/contact) with a short description and we will send a quote." },
];

export function ProductsView() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Software products by ${site.name}`,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: p.name,
        description: p.summary,
        applicationCategory: "BusinessApplication",
        url: `${site.url}/products#${p.slug}`,
        provider: { "@id": `${site.url}/#organization` },
      },
    })),
  };

  return (
    <>
      <PageJsonLd path="/products" type="CollectionPage" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero crumbs={[{ label: "Products" }]} eyebrow="Our products" title="Business software, ready to fit the way you work"
        text="Five products from Next Vision Technologies: HR, business management, hotel and restaurant, healthcare and POS billing. Each one is set up and tailored for your business.">
        <Button href="/book-demo" size="lg">Book a free demo <ArrowRight className="size-4" /></Button>
        <Button href={whatsappLink("Hi Next Vision, I'd like to know more about your software products.")} variant="light" size="lg"><SocialIcon name="whatsapp" className="size-5" /> WhatsApp us</Button>
      </PageHero>

      <nav aria-label="Products" className="border-b border-line bg-surface">
        <ul className="container-page flex flex-wrap gap-2 py-5">
          {products.map((p) => (
            <li key={p.slug}><a href={`#${p.slug}`} className="inline-flex rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-heading transition hover:border-brand-600/40 hover:text-brand-600">{p.name}</a></li>
          ))}
        </ul>
      </nav>

      <div className="container-page flex flex-col gap-16 py-16 sm:gap-20 sm:py-20">
        {products.map((p, i) => {
          const Icon = icons[p.icon];
          const service = getService(p.service);
          return (
            <section key={p.slug} id={p.slug} aria-labelledby={`${p.slug}-title`} className="scroll-mt-32 rounded-[1.75rem] border border-line bg-card p-6 shadow-card sm:p-10">
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
                <div className="flex min-w-0 flex-col gap-8">
                  <header className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <span className="solid-primary inline-flex size-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-lift"><Icon className="size-7" aria-hidden /></span>
                      <span className="text-xs font-semibold tracking-[0.16em] text-brand-600 uppercase">Product {i + 1} of {products.length}</span>
                    </div>
                    <h2 id={`${p.slug}-title`} className="text-3xl font-extrabold text-heading sm:text-4xl">{p.name}</h2>
                    <p className="text-lg font-semibold text-brand-600">{p.tagline}</p>
                    <p className="text-lg leading-relaxed text-body">{p.summary}</p>
                  </header>

                  <div>
                    <h3 className="text-xl font-bold text-heading">What it covers</h3>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {p.modules.map((m) => (
                        <li key={m.title} className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4">
                          <span className="solid-primary mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-white"><Check className="size-3.5" strokeWidth={3} /></span>
                          <span><span className="block font-semibold text-heading">{m.title}</span><span className="text-sm text-muted">{m.text}</span></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <aside className="flex flex-col gap-6">
                  <div>
                    <h3 className="text-lg font-bold text-heading">Who it is for</h3>
                    <ul className="mt-3 flex flex-col gap-2.5 text-body">
                      {p.audience.map((a) => <li key={a} className="flex gap-2.5"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />{a}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-heading">What you gain</h3>
                    <ul className="mt-3 flex flex-col gap-2.5 text-body">
                      {p.benefits.map((a) => <li key={a} className="flex gap-2.5"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-glow-400" aria-hidden />{a}</li>)}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Button href={`/book-demo`} className="w-full">Book a demo <ArrowRight className="size-4" /></Button>
                    <Button href={whatsappLink(`Hi Next Vision, I'd like to know more about your ${p.name}.`)} variant="secondary" className="w-full"><SocialIcon name="whatsapp" className="size-5" /> Ask on WhatsApp</Button>
                  </div>
                  <p className="text-sm text-muted">
                    {p.link && <><Link href={p.link.href} className="font-semibold text-brand-600 underline decoration-brand-600/30 underline-offset-4 hover:decoration-brand-600">{p.link.label}</Link>. </>}
                    Need changes? See our <Link href={`/services/${p.service}`} className="font-semibold text-brand-600 underline decoration-brand-600/30 underline-offset-4 hover:decoration-brand-600">{service?.title}</Link> service.
                  </p>
                </aside>
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading eyebrow="Why choose us" title="One team that builds, sets up and supports it" />
          <ul className="grid gap-5 md:grid-cols-3">
            {[
              { t: "Tailored to you", d: "Modules, fields, reports and branding are adjusted to match your workflow." },
              { t: "Built by our own team", d: "The same developers who plan your software build it and answer your questions." },
              { t: "Room to grow", d: "Start with the modules you need and add users, branches or features later." },
            ].map((x) => (
              <li key={x.t} className="rounded-2xl border border-line bg-card p-6">
                <p className="font-bold text-heading">{x.t}</p>
                <p className="mt-2 text-sm text-muted">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20"><Faq items={faqs} title="Product questions" /></section>
      <CtaBand title="Ready to see the software in action?" text="Tell us about your business and we will show you the product that fits, with a free demo and quote." />
    </>
  );
}
