import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "../posts";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  const summary = post.metaDescription ?? post.description;

  return {
    title: { absolute: post.metaTitle ?? post.title },
    description: summary,
    keywords: post.keywords,
    alternates: {
      canonical: `https://www.forelandmarine.com/insights/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Foreland Marine`,
      description: summary,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: ["Foreland Marine Consultancy"],
      url: `https://www.forelandmarine.com/insights/${post.slug}`,
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const SERVICE_LINKS: Record<string, { href: string; label: string }> = {
  "New Build": { href: "/owners-representation", label: "New Build Owner's Representation" },
  "Refit": { href: "/refit", label: "Refit Project Management" },
  "Yacht Management": { href: "/yacht-management", label: "Yacht Management" },
  "Technical": { href: "/technical-consultancy", label: "Technical Consultancy" },
  "Compliance": { href: "/yacht-management", label: "Yacht Management" },
};

/**
 * Where an article overlaps a chapter of The First Owner's Reference, point at
 * it. The publication is the deeper treatment and the two sites should read as
 * one body of work rather than two competing ones.
 */
const REFERENCE_LINKS: Record<string, { href: string; label: string }> = {
  "understanding-yacht-management-costs-10-percent-rule": {
    href: "https://firstownersreference.com/01-reality-of-ownership",
    label: "Chapter 01: Superyacht running costs and the 10 percent rule",
  },
  "how-to-buy-your-first-superyacht": {
    href: "https://firstownersreference.com/04-acquisition-process",
    label: "Chapter 04: The acquisition process",
  },
  "what-is-a-yacht-owners-representative": {
    href: "https://firstownersreference.com/03-how-the-industry-works",
    label: "Chapter 03: How the industry actually works",
  },
  "owners-representative-vs-project-manager-vs-broker": {
    href: "https://firstownersreference.com/03-how-the-industry-works",
    label: "Chapter 03: How the industry actually works",
  },
  "owner-representative-vs-yacht-manager": {
    href: "https://firstownersreference.com/07-operations",
    label: "Chapter 07: Operations",
  },
  "how-much-does-a-superyacht-refit-cost": {
    href: "https://firstownersreference.com/06-refit",
    label: "Chapter 06: When to refit and when to sell",
  },
  "refit-project-management-what-to-expect": {
    href: "https://firstownersreference.com/06-refit",
    label: "Chapter 06: When to refit and when to sell",
  },
  "choosing-shipyard-yacht-refit": {
    href: "https://firstownersreference.com/06-refit",
    label: "Chapter 06: When to refit and when to sell",
  },
  "yacht-new-build-contract-what-to-negotiate": {
    href: "https://firstownersreference.com/05-new-build-versus-brokerage",
    label: "Chapter 05: New build versus brokerage",
  },
  "the-role-of-an-owners-representative": {
    href: "https://firstownersreference.com/05-new-build-versus-brokerage",
    label: "Chapter 05: New build versus brokerage",
  },
  "owner-representation-during-yard-selection": {
    href: "https://firstownersreference.com/05-new-build-versus-brokerage",
    label: "Chapter 05: New build versus brokerage",
  },
  "superyacht-crew-salary-guide": {
    href: "https://firstownersreference.com/tools/captain-and-crew-salary-2026",
    label: "Captain and crew salary benchmarks, 2026",
  },
  "flag-state-registration-guide-for-yacht-owners": {
    href: "https://firstownersreference.com/glossary",
    label: "Flag state entries in the glossary",
  },
  "sailing-vs-motor-yacht-management-differences": {
    href: "https://firstownersreference.com/08-motor-versus-sail",
    label: "Chapter 08: Motor versus sail",
  },
  "choosing-yacht-management-company": {
    href: "https://firstownersreference.com/07-operations",
    label: "Chapter 07: Operations",
  },
  "why-independent-yacht-management-matters": {
    href: "https://firstownersreference.com/03-how-the-industry-works",
    label: "Chapter 03: How the industry actually works",
  },
  "ism-compliance-yachts-under-500gt": {
    href: "https://firstownersreference.com/07-operations",
    label: "Chapter 07: Operations",
  },
};

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  // Take the next three posts in the same category, wrapping round, so every
  // article receives related links rather than only the first few listed.
  const sameCategory = posts.filter((p) => p.category === post.category);
  const position = sameCategory.findIndex((p) => p.slug === post.slug);
  const relatedPosts = [1, 2, 3]
    .map((offset) => sameCategory[(position + offset) % sameCategory.length])
    .filter((p, i, arr) => p.slug !== post.slug && arr.indexOf(p) === i);
  const fallbackRelated =
    relatedPosts.length < 3
      ? posts.filter((p) => p.slug !== post.slug && p.category !== post.category).slice(0, 3 - relatedPosts.length)
      : [];
  const allRelated = [...relatedPosts, ...fallbackRelated];
  const serviceLink = SERVICE_LINKS[post.category];
  const referenceLink = REFERENCE_LINKS[post.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: {
      "@type": "ImageObject",
      url: `https://www.forelandmarine.com/insights/${post.slug}/opengraph-image/${post.slug}`,
      width: 1200,
      height: 630,
    },
    inLanguage: "en-GB",
    keywords: post.keywords?.join(", "),
    articleSection: post.category,
    author: {
      "@type": "Person",
      "@id": "https://www.forelandmarine.com/#jack-macnally",
      name: "Jack MacNally",
      jobTitle: "Director, Foreland Marine",
      url: "https://www.forelandmarine.com/about",
      sameAs: ["https://www.linkedin.com/in/jmacnally/"],
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.forelandmarine.com/#organization",
      name: "Foreland Marine Consultancy Ltd",
      url: "https://www.forelandmarine.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.forelandmarine.com/logos/foreland-marine-white.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.forelandmarine.com/insights/${post.slug}`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".article-summary", ".faq-answer"],
    },
    ...(post.originalPublication
      ? {
          citation: {
            "@type": "Article",
            headline: post.originalPublication.title,
            author: { "@id": "https://www.forelandmarine.com/#jack-macnally" },
            ...(post.originalPublication.published
              ? { datePublished: post.originalPublication.published }
              : {}),
            ...(post.originalPublication.pages ? { pagination: post.originalPublication.pages } : {}),
            ...(post.originalPublication.url ? { url: post.originalPublication.url } : {}),
            isPartOf: {
              "@type": "PublicationIssue",
              issueNumber: post.originalPublication.issue,
              isPartOf: {
                "@type": "Periodical",
                name: post.originalPublication.periodical,
                publisher: {
                  "@type": "Organization",
                  name: "The Superyacht Group",
                  url: "https://www.superyachtnews.com",
                },
              },
            },
          },
        }
      : {}),
  };

  const faqJsonLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <section className="py-16 sm:py-20 lg:py-24 bg-bg1 min-h-screen">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors mb-10"
          >
            <svg aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 12L6 8l4-4" />
            </svg>
            Back to Insights
          </Link>

          {/* Meta */}
          <div className="flex items-center gap-3 mb-5">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-accent">
              {post.category}
            </span>
            <span className="text-muted/40">|</span>
            <time className="text-xs text-muted/60" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
            <span className="text-muted/40">|</span>
            <span className="text-xs text-muted/60">{post.readTime}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Description / answer summary (marked speakable for answer engines) */}
          <p className="article-summary text-lg text-muted leading-relaxed mb-8">
            {post.description}
          </p>

          {/* Author byline */}
          <div className="flex items-center gap-3 mb-12 pb-8 border-b border-white/8">
            <div className="w-10 h-10 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent text-sm font-semibold">
              JM
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-white">
                By <Link href="/about" className="hover:text-accent transition-colors">Jack MacNally</Link>
              </span>
              <span className="text-xs text-muted/60">Director, Foreland Marine</span>
            </div>
          </div>

          {/* First publication, where the piece ran in print before the web */}
          {post.originalPublication && (
            <div className="mb-12 -mt-4 border-l-2 border-accent/60 pl-5 py-1">
              <p className="text-xs text-muted/60 uppercase tracking-widest mb-2">
                First published in print
              </p>
              <p className="text-sm text-muted leading-relaxed">
                A longer version of this analysis appeared as{" "}
                <i>{post.originalPublication.title}</i> in{" "}
                {post.originalPublication.periodical},{" "}
                {post.originalPublication.issue}
                {post.originalPublication.published
                  ? `, ${formatDate(post.originalPublication.published)}`
                  : ""}
                {post.originalPublication.pages
                  ? `, pages ${post.originalPublication.pages.replace("-", " to ")}`
                  : ""}
                .
                {post.originalPublication.url && (
                  <>
                    {" "}
                    <a
                      href={post.originalPublication.url}
                      className="text-accent underline underline-offset-2 hover:text-white transition-colors"
                    >
                      Read the issue
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          )}

          {/* Article content */}
          <div
            className="prose prose-invert prose-lg max-w-none
              [&>p]:text-muted [&>p]:leading-relaxed [&>p]:mb-6
              [&>h2]:text-white [&>h2]:text-2xl [&>h2]:font-light [&>h2]:mt-12 [&>h2]:mb-4
              [&>h3]:text-white [&>h3]:text-xl [&>h3]:font-light [&>h3]:mt-8 [&>h3]:mb-3
              [&>ul]:text-muted [&>ul]:mb-6 [&>ul]:list-disc [&>ul]:pl-6 [&>ul>li]:mb-2
              [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-white
              [&>blockquote]:border-l-2 [&>blockquote]:border-accent [&>blockquote]:pl-6 [&>blockquote]:italic [&>blockquote]:text-muted/80
              [&_.table-scroll]:overflow-x-auto [&_.table-scroll]:mb-8
              [&_table]:w-full [&_table]:min-w-[36rem] [&_table]:text-sm [&_table]:border-collapse
              [&_th]:text-left [&_th]:text-white [&_th]:font-semibold [&_th]:align-top [&_th]:py-3 [&_th]:pr-5 [&_th]:border-b [&_th]:border-white/20
              [&_td]:text-muted [&_td]:align-top [&_td]:py-3 [&_td]:pr-5 [&_td]:border-b [&_td]:border-white/8
              [&>figure]:my-10 [&_figure_img]:w-full [&_figure_img]:h-auto [&_figure_img]:rounded-sm
              [&_figcaption]:text-sm [&_figcaption]:text-muted/80 [&_figcaption]:mt-3"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* FAQs */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-16 pt-10 border-t border-white/8">
              <h2 className="text-2xl font-light text-white mb-8">Frequently asked questions</h2>
              <div className="space-y-6">
                {post.faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-white/8 pb-6 last:border-b-0">
                    <h3 className="text-lg font-light text-white mb-3 leading-snug">
                      {faq.question}
                    </h3>
                    <p className="faq-answer text-muted leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related service */}
          {serviceLink && (
            <div className="mt-16 pt-8 border-t border-white/8">
              <p className="text-xs text-muted/60 uppercase tracking-widest mb-3">Related service</p>
              <Link
                href={serviceLink.href}
                className="text-base text-accent hover:text-white transition-colors"
              >
                {serviceLink.label} &rarr;
              </Link>
            </div>
          )}

          {/* The First Owner's Reference */}
          {referenceLink && (
            <div className="mt-12 pt-8 border-t border-white/8">
              <p className="text-xs text-muted/60 uppercase tracking-widest mb-3">
                In The First Owner&apos;s Reference
              </p>
              <a
                href={referenceLink.href}
                className="text-base text-accent hover:text-white transition-colors"
              >
                {referenceLink.label} &rarr;
              </a>
              <p className="mt-2 text-sm text-muted/70">
                The First Owner&apos;s Reference is our independent field manual
                for first-time buyers. Longer, sourced, and free to read.
              </p>
            </div>
          )}

          {/* Related articles */}
          {allRelated.length > 0 && (
            <div className="mt-12">
              <p className="text-xs text-muted/60 uppercase tracking-widest mb-4">Continue reading</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {allRelated.map((rp) => (
                  <Link
                    key={rp.slug}
                    href={`/insights/${rp.slug}`}
                    className="group block border border-white/8 rounded bg-bg0/40 hover:bg-bg0/70 hover:border-accent/30 transition-all duration-300 p-5"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-accent mb-2 block">
                      {rp.category}
                    </span>
                    <h3 className="text-sm font-light text-white group-hover:text-accent transition-colors leading-snug">
                      {rp.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="border border-white/10 rounded-lg p-8 sm:p-10 mt-16 text-center">
            <h2 className="text-xl font-light text-white mb-3">
              Need expert advice?
            </h2>
            <p className="text-muted text-sm leading-relaxed mb-6 max-w-lg mx-auto">
              Whether you have a specific question or want to discuss how we can
              support your vessel, our team is here to help.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-bg0 text-sm font-medium rounded hover:bg-accent/90 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
