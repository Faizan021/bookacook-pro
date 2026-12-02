import React, { useState } from "react";
import { Award, Check, Code2, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";

type PartnerRole = "caterer" | "planner" | "restaurant";

interface PartnerEmbedBadgeCardProps {
  role: PartnerRole;
  slug: string;
  businessName: string;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getProfileUrl(role: PartnerRole, slug: string): string {
  const safeSlug = encodeURIComponent(slug || "demo");
  if (role === "caterer") return `https://speisely.de/catering/${safeSlug}`;
  if (role === "planner") return `https://speisely.de/planner/${safeSlug}`;
  return `https://speisely.de/restaurant/${safeSlug}`;
}

function getEmbedUrl(role: PartnerRole, slug: string): string | null {
  const safeSlug = encodeURIComponent(slug || "demo");
  if (role === "caterer") return `https://speisely.de/embed/catering/${safeSlug}/brief-intake`;
  if (role === "planner") return `https://speisely.de/embed/planner/${safeSlug}/inquiry`;
  return null;
}

export function PartnerEmbedBadgeCard({ role, slug, businessName }: PartnerEmbedBadgeCardProps) {
  const { lang } = useI18n();
  const tt = (de: string, en: string) => (lang === "de" ? de : en);
  const [copiedId, setCopiedId] = useState<"badge" | "embed" | null>(null);

  if (!slug) return null;

  const profileUrl = getProfileUrl(role, slug);
  const embedUrl = getEmbedUrl(role, slug);
  const safeName = escapeHtmlAttr(businessName || "Speisely Partner");

  const ctaLabelDe =
    role === "restaurant"
      ? `${safeName} direkt auf Speisely bestellen`
      : role === "planner"
        ? `${safeName} auf Speisely anfragen`
        : `${safeName} — Catering über Speisely anfragen`;

  const badgeHtml = `<a href="${profileUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border-radius:12px;background:#0f2e24;color:#faf6ee;font-family:system-ui,-apple-system,sans-serif;font-size:14px;font-weight:600;text-decoration:none;border:1px solid #e6b84a;"><span>&#9733; Verifiziert auf Speisely</span><span style="color:#e6b84a;font-size:12px;">Jetzt anfragen &rarr;</span></a>`;

  const embedHtml = embedUrl
    ? `<iframe src="${embedUrl}" title="${ctaLabelDe}" width="100%" height="680" style="border:1px solid #e2e8e4;border-radius:16px;" loading="lazy"></iframe>\n<p style="margin-top:8px;font-size:12px;font-family:system-ui,sans-serif;">Anfrage-Formular bereitgestellt über <a href="${profileUrl}" target="_blank" rel="noopener noreferrer">${safeName} auf Speisely</a>.</p>`
    : null;

  const handleCopy = (id: "badge" | "embed", text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success(
      tt("HTML-Code in die Zwischenablage kopiert!", "HTML snippet copied to clipboard!"),
    );
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="surface-card p-6 border-2 border-forest/15 rounded-2xl bg-white max-w-3xl space-y-5 text-left">
      <div className="flex items-start gap-4">
        <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-forest shrink-0">
          <Award className="h-5 w-5 text-[#b5841d]" />
        </div>
        <div className="space-y-1">
          <h3 className="font-display font-semibold text-lg text-forest">
            {tt("Website-Siegel & Anfrage-Widget", "Website Partner Badge & Inquiry Widget")}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {tt(
              "Betten Sie Ihr offizielles Speisely-Partner-Siegel auf Ihrer eigenen Website ein. So können Besucher direkt anfragen und Google sowie KI-Suchmaschinen erkennen die verifizierte Verbindung.",
              "Embed your verified Speisely partner badge on your own website so visitors can inquire directly and search engines confirm your verified profile link.",
            )}
          </p>
        </div>
      </div>

      {/* Live Preview */}
      <div className="rounded-xl bg-[#faf6ee]/70 border border-[#eadfce] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-forest/70">
          {tt("Live-Vorschau:", "Live Preview:")}
        </span>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0f2e24] text-[#faf6ee] text-sm font-semibold border border-[#e6b84a] hover:opacity-95 transition-opacity"
        >
          <span>★ {tt("Verifiziert auf Speisely", "Verified on Speisely")}</span>
          <span className="text-[#e6b84a] text-xs">{tt("Jetzt anfragen →", "Inquire →")}</span>
        </a>
      </div>

      {/* HTML Badge Snippet */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-forest/75 uppercase tracking-wider flex items-center gap-1.5">
            <Code2 className="h-3.5 w-3.5" />
            {tt(
              "1. Partner-Siegel HTML (Footer oder Kontaktseite)",
              "1. Partner Badge HTML (Footer or Contact Page)",
            )}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => handleCopy("badge", badgeHtml)}
            className="min-h-[44px] sm:min-h-[36px] rounded-xl border-[#eadfce] text-forest cursor-pointer"
          >
            {copiedId === "badge" ? (
              <Check className="h-4 w-4 mr-1.5" />
            ) : (
              <Copy className="h-4 w-4 mr-1.5" />
            )}
            {tt("Code kopieren", "Copy HTML")}
          </Button>
        </div>
        <pre className="bg-forest/[0.03] border border-[#eadfce] rounded-xl p-3 text-[11px] font-mono text-forest/80 overflow-x-auto select-all whitespace-pre-wrap break-all">
          {badgeHtml}
        </pre>
      </div>

      {/* iFrame Inquiry Embed (Caterer & Planner) */}
      {embedHtml && (
        <div className="space-y-2 pt-2 border-t border-[#eadfce]/60">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-forest/75 uppercase tracking-wider flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5" />
              {tt(
                "2. Direktes Anfrage-Formular (iFrame Embed)",
                "2. Direct Inquiry Form (iFrame Embed)",
              )}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => handleCopy("embed", embedHtml)}
              className="min-h-[44px] sm:min-h-[36px] rounded-xl border-[#eadfce] text-forest cursor-pointer"
            >
              {copiedId === "embed" ? (
                <Check className="h-4 w-4 mr-1.5" />
              ) : (
                <Copy className="h-4 w-4 mr-1.5" />
              )}
              {tt("Embed kopieren", "Copy Embed")}
            </Button>
          </div>
          <pre className="bg-forest/[0.03] border border-[#eadfce] rounded-xl p-3 text-[11px] font-mono text-forest/80 overflow-x-auto select-all whitespace-pre-wrap break-all">
            {embedHtml}
          </pre>
        </div>
      )}
    </div>
  );
}
