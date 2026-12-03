import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { trackEvent } from "@/utils/posthog";
import { SiteShell } from "@/components/SiteShell";
import { useI18n } from "@/i18n/I18nProvider";
import { blogPosts } from "@/data/blog";
import {
  ArrowLeft,
  CalendarDays,
  User,
  Share2,
  HelpCircle,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

const LEGACY_BLOG_REDIRECTS: Record<string, string> = {
  "plan-perfect-corporate-event-berlin-munich": "plan-perfect-corporate-event-germany",
  "restaurant-bestellen-ohne-provision-speisely": "restaurant-bestellen-direkt-speisely",
};

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    if (LEGACY_BLOG_REDIRECTS[params.slug]) {
      throw redirect({
        href: `/blog/${LEGACY_BLOG_REDIRECTS[params.slug]}`,
        statusCode: 301,
      });
    }

    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Blog — Speisely" }] };
    const rawDesc = loaderData.description.de;
    const description = rawDesc.length > 160 ? rawDesc.slice(0, 157) + "..." : rawDesc;
    const title = loaderData.metaTitle?.de || `${loaderData.title.de} | Speisely Blog`;
    const ogImage = loaderData.image || "https://speisely.de/og-default.jpg";
    const canonicalUrl = `https://speisely.de/blog/${loaderData.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: loaderData.title.de },
        { property: "og:description", content: description },
        { property: "og:image", content: ogImage },
        { property: "og:url", content: canonicalUrl },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["Article", "NewsArticle"],
            headline: loaderData.title.de,
            description: description,
            image: ogImage,
            datePublished: loaderData.date,
            dateModified: loaderData.dateModified || loaderData.date,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": canonicalUrl,
              ...(loaderData.reviewedBy
                ? {
                    reviewedBy: {
                      "@type": "Organization",
                      name: loaderData.reviewedBy.name,
                      url: loaderData.reviewedBy.url || "https://speisely.de/partners",
                    },
                  }
                : {}),
            },
            author: {
              "@type": "Organization",
              name: loaderData.author || "Speisely B2B Redaktion",
              url: "https://speisely.de/about",
            },
            publisher: {
              "@type": "Organization",
              name: "Speisely",
              logo: {
                "@type": "ImageObject",
                url: "https://speisely.de/speisely_logo.png",
              },
            },
            url: canonicalUrl,
          }),
        },
        ...(loaderData.faq && loaderData.faq.length > 0
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: loaderData.faq.map((item) => {
                    const q =
                      typeof item.question === "object" && item.question !== null
                        ? (item.question as { de: string; en: string }).de
                        : (item.question as string);
                    const a =
                      typeof item.answer === "object" && item.answer !== null
                        ? (item.answer as { de: string; en: string }).de
                        : (item.answer as string);
                    return {
                      "@type": "Question",
                      name: q,
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: a,
                      },
                    };
                  }),
                }),
              },
            ]
          : []),
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const post = Route.useLoaderData();
  const { lang } = useI18n();
  const tt = (de: string, en: string) => (lang === "de" ? de : en);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    trackEvent("blog_article_opened", {
      slug: post.slug,
      title: post.title.en,
    });
  }, [post.slug]);

  return (
    <SiteShell>
      <main className="bg-background pb-20">
        <article>
          {/* Header */}
          <header className="relative pt-10 lg:pt-16 pb-12 overflow-hidden bg-gradient-to-b from-forest/[0.04] via-transparent to-transparent">
            <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest/60 hover:text-forest mb-8 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> {tt("Zurück zum Blog", "Back to Blog")}
              </Link>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center rounded-full bg-[#E6B84A]/20 border border-[#E6B84A]/40 text-forest px-3.5 py-1 text-xs font-bold tracking-wide">
                  {post.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-forest/70">
                  <CalendarDays className="h-3.5 w-3.5" /> {post.date}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display text-forest leading-[1.08] mb-6">
                {post.title[lang]}
              </h1>

              <p className="text-xl text-forest/80 leading-relaxed font-normal">
                {post.description[lang]}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-forest/10 pt-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#eadfce] text-[#083822] grid place-items-center shrink-0">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-forest">{post.author}</div>
                    <div className="text-xs text-forest/70 flex items-center gap-2 flex-wrap">
                      <span>{tt("Speisely B2B Redaktion", "Speisely B2B Editorial")}</span>
                      {post.dateModified && (
                        <>
                          <span className="text-forest/30">·</span>
                          <span className="text-forest/75 font-medium">
                            {tt("Aktualisiert", "Updated")}: {post.dateModified}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {post.reviewedBy && (
                  <div className="flex items-center gap-2 rounded-xl bg-forest/[0.04] border border-forest/10 px-3.5 py-2 text-xs">
                    <ShieldCheck className="h-4 w-4 text-[#b28a3c] shrink-0" />
                    <div>
                      <span className="text-forest/60 block text-[10px] uppercase font-bold tracking-wider">
                        {tt("Fachlich geprüft", "Fact-checked by")}
                      </span>
                      {post.reviewedBy.url ? (
                        <a
                          href={post.reviewedBy.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-forest hover:text-[#b28a3c] underline underline-offset-2 transition-colors"
                        >
                          {post.reviewedBy.name}
                        </a>
                      ) : (
                        <span className="font-semibold text-forest">{post.reviewedBy.name}</span>
                      )}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    toast.success(
                      tt("Link in die Zwischenablage kopiert!", "Link copied to clipboard!"),
                    );
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-4 py-2 text-xs font-semibold text-forest hover:bg-cream transition-colors"
                >
                  <Share2 className="h-3.5 w-3.5" /> {tt("Teilen", "Share")}
                </button>
              </div>
            </div>
          </header>

          {/* Featured Image Frame with Editorial Passe-Partout & Journalistic Caption */}
          <figure className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mb-16">
            <div className="relative overflow-hidden rounded-3xl border-2 border-forest/15 bg-white p-3 sm:p-4 shadow-xl max-w-2xl mx-auto transition-all duration-300 hover:border-[#E6B84A]/60 hover:shadow-2xl">
              <img
                src={post.image}
                alt={post.title[lang]}
                className="w-full h-auto max-h-[520px] object-contain rounded-2xl mx-auto"
                width={1200}
                height={900}
                loading="eager"
              />
            </div>
            <figcaption className="text-center text-xs text-forest/65 mt-3.5 font-medium tracking-wide max-w-xl mx-auto">
              {tt(
                "Offizielle Auswahl: Speisely nimmt an Phase 1 des Google for Startups Immersion EMEA Programms teil — powered by Antler.",
                "Official selection: Speisely joins Phase 1 of Google for Startups Immersion EMEA — powered by Antler.",
              )}
            </figcaption>
          </figure>

          {/* Article Content */}
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            {/* Executive Briefing Dossier Card */}
            {post.tldr && post.tldr[lang] && post.tldr[lang].length > 0 && (
              <aside className="mb-12 rounded-2xl bg-[#FBF9F4] border border-forest/15 border-l-4 border-l-[#E6B84A] p-6 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-forest/10">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#E6B84A] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-forest/80">
                      {tt(
                        "Executive Briefing · Auf einen Blick",
                        "Executive Briefing · At a Glance",
                      )}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#b28a3c] bg-[#b28a3c]/10 px-2.5 py-0.5 rounded-full border border-[#b28a3c]/20">
                    TL;DR
                  </span>
                </div>
                <ul className="space-y-3.5">
                  {post.tldr[lang].map((item: string, idx: number) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-forest/85 text-[15px] sm:text-base leading-relaxed sm:text-justify hyphens-auto [text-justify:inter-word]"
                    >
                      <span className="text-[#b28a3c] font-black text-lg leading-none mt-0.5 shrink-0">
                        ✦
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {/* High-End Editorial Typography Container */}
            <div
              lang={lang}
              className="editorial-article max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content[lang] }}
            />

            {/* FAQ Section (if exists) */}
            {post.faq && post.faq.length > 0 && (
              <div className="mt-16 border-t border-forest/10 pt-16">
                <div className="flex items-center gap-3 mb-8">
                  <HelpCircle className="h-8 w-8 text-forest" />
                  <h2 className="text-3xl font-display font-bold text-forest">
                    {tt("Häufig gestellte Fragen (FAQ)", "Frequently Asked Questions (FAQ)")}
                  </h2>
                </div>

                <div className="space-y-4">
                  {post.faq.map((item: any, index: number) => {
                    const isOpen = openFaqIndex === index;
                    const questionText =
                      typeof item.question === "object"
                        ? item.question[lang] || item.question.de
                        : item.question;
                    const answerText =
                      typeof item.answer === "object"
                        ? item.answer[lang] || item.answer.de
                        : item.answer;
                    return (
                      <div
                        key={index}
                        className={`border border-[#eadfce]/50 rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? "bg-white shadow-md" : "bg-cream/40 hover:bg-cream/80"}`}
                      >
                        <button
                          onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                          className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                          aria-expanded={isOpen}
                        >
                          <h3 className="font-bold text-forest text-base sm:text-lg pr-8">
                            {questionText}
                          </h3>
                          <ChevronDown
                            className={`h-5 w-5 text-forest shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>

                        <div
                          className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px] opacity-100 pb-5" : "max-h-0 opacity-0"}`}
                          aria-hidden={!isOpen}
                        >
                          <p className="text-sm text-forest/80 leading-relaxed">
                            {typeof item.answer === "object"
                              ? item.answer[lang] || item.answer.de
                              : item.answer}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Related Content / Services Component */}
            <div className="mt-16 rounded-2xl bg-cream border border-[#eadfce] p-8 sm:p-10 text-center shadow-sm">
              <h3 className="font-display text-3xl text-forest mb-4">
                {post.category === "Catering"
                  ? tt(
                      "Bereit für dein nächstes Event-Catering?",
                      "Ready for your next event catering?",
                    )
                  : post.category === "Event Planning"
                    ? tt("Brauchst du Unterstützung bei der Planung?", "Need help with planning?")
                    : post.category === "Company"
                      ? tt("Werde Teil von Speisely", "Become part of Speisely")
                      : tt("Essen bestellen ohne Provision?", "Order food without commission?")}
              </h3>
              <p className="text-forest/75 mb-8 max-w-lg mx-auto">
                {post.category === "Catering"
                  ? tt(
                      "Entdecke handverlesene Caterer auf unserem Marktplatz.",
                      "Discover hand-picked caterers on our marketplace.",
                    )
                  : post.category === "Event Planning"
                    ? tt(
                        "Finde geprüfte Eventplaner für dein nächstes großes Projekt.",
                        "Find vetted event planners for your next big project.",
                      )
                    : post.category === "Company"
                      ? tt(
                          "Registriere dein Unternehmen als Partner und profitiere von 0% Bestellprovision.",
                          "Register your business as a partner and benefit from 0% order commission.",
                        )
                      : tt(
                          "Unterstütze lokale Restaurants und bestelle direkt über Speisely.",
                          "Support local restaurants and order directly via Speisely.",
                        )}
              </p>
              <Link
                to={
                  post.category === "Catering"
                    ? "/catering"
                    : post.category === "Event Planning"
                      ? "/planner"
                      : post.category === "Company"
                        ? "/partners"
                        : "/restaurants"
                }
                onClick={() =>
                  trackEvent("related_service_cta_clicked", {
                    location: "blog_detail_footer",
                    category: post.category,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#b28a3c] text-[#16372f] px-8 py-3.5 text-sm font-semibold hover:opacity-90 shadow-lg transition-transform hover:scale-105"
              >
                {post.category === "Catering"
                  ? tt("Caterer entdecken", "Discover Caterers")
                  : post.category === "Event Planning"
                    ? tt("Eventplaner finden", "Find Planners")
                    : post.category === "Company"
                      ? tt("Partner werden", "Become a Partner")
                      : tt("Jetzt lokal bestellen", "Order Local Now")}
              </Link>
            </div>
          </div>
        </article>
      </main>
    </SiteShell>
  );
}
