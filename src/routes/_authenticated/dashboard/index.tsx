import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { getUserProfile } from "@/lib/auth/get-user-profile.functions";
import { getPartnerWorkspaces } from "@/lib/auth/workspace.functions";
import { Store, ChefHat, CalendarHeart, PlusCircle, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/_authenticated/dashboard/")({
  ssr: false,
  beforeLoad: async () => {
    const profile = await getUserProfile();
    if (profile.primaryRole !== "partner") {
      throw redirect({ to: "/customer" });
    }
  },
  loader: async () => {
    const workspaces = await getPartnerWorkspaces();
    return { workspaces };
  },
  component: PartnerHub,
});

function PartnerHub() {
  const { workspaces } = Route.useLoaderData();
  const { lang } = useI18n();
  const tt = (de: string, en: string) => (lang === "de" ? de : en);

  const cards = [
    {
      title: tt("Restaurant", "Restaurant"),
      desc: tt("Bestellungen & Tische", "Orders & Reservations"),
      icon: Store,
      active: workspaces.restaurant,
      name: workspaces.restaurantName,
      link: "/restaurant",
    },
    {
      title: tt("Catering", "Catering"),
      desc: tt("Catering-Anfragen", "Catering Briefs"),
      icon: ChefHat,
      active: workspaces.caterer,
      name: workspaces.catererName,
      link: "/caterer",
    },
    {
      title: tt("Event Planner", "Event Planner"),
      desc: tt("Dienstleistungen & Events", "Services & Events"),
      icon: CalendarHeart,
      active: workspaces.planner,
      name: workspaces.plannerName,
      link: "/dashboard/planner",
    },
  ];

  const hasAnyActive = Boolean(workspaces.restaurant || workspaces.caterer || workspaces.planner);

  return (
    <SiteShell>
      <div className="pt-24 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-serif text-forest mb-2">
                {tt("Partner Hub", "Partner Hub")}
              </h1>
              <p className="text-forest/70">
                {hasAnyActive
                  ? tt(
                      "Verwalten Sie Ihre aktiven Arbeitsbereiche auf Speisely.",
                      "Manage your active workspaces on Speisely.",
                    )
                  : tt(
                      "Vielen Dank für Ihre Registrierung! Ihr Partner-Profil wird gerade von uns geprüft und eingerichtet.",
                      "Thank you for registering! Your partner profile is currently under review and being set up by our team.",
                    )}
              </p>
            </div>
          </div>

          {!hasAnyActive ? (
            <div className="bg-white rounded-3xl border border-[#eadfce] p-8 shadow-sm space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-xs font-semibold text-amber-900">
                ⏳{" "}
                {tt(
                  "Freischaltung & Done-For-You Setup läuft",
                  "Pending Approval & Done-For-You Setup",
                )}
              </div>
              <h2 className="text-2xl font-serif text-forest">
                {tt(
                  "Euer Profil ist bei uns eingegangen!",
                  "We've received your partner registration!",
                )}
              </h2>
              <p className="text-sm sm:text-base text-forest/75 leading-relaxed max-w-2xl">
                {tt(
                  "Sie müssen hier nichts selbst zusammenklicken: Unser Team prüft Ihre Angaben, übernimmt Ihre Speisekarte und Fotos und schickt Ihnen innerhalb von 24 Stunden die fertige Vorschau zur Freigabe per WhatsApp oder E-Mail.",
                  "No manual setup needed: our team is reviewing your details, importing your menu and photos, and will send your finished preview for approval via WhatsApp or email within 24 hours.",
                )}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="mailto:info@speisely.de?subject=Partner%20Freischaltung%20Speisely"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest text-white px-5 py-2.5 text-sm font-medium hover:bg-forest/90 transition"
                >
                  {tt("Frage an Speisely senden", "Message Speisely Support")}
                </a>
                <Link
                  to="/catering"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#eadfce] bg-[#FAF7F0] text-forest px-5 py-2.5 text-sm font-medium hover:border-forest/40 transition"
                >
                  {tt("Catering-Marktplatz ansehen", "Browse Catering Marketplace")}
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cards
                .filter((c) => c.active)
                .map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={i}
                      className="bg-white rounded-2xl border border-[#eadfce] overflow-hidden flex flex-col transition-all hover:shadow-md hover:border-[#b28a3c]/50"
                    >
                      <div className="p-6 flex-grow space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-[#F6F5F2] flex items-center justify-center">
                          <Icon className="w-6 h-6 text-[#b28a3c]" />
                        </div>
                        <div>
                          <h3 className="text-lg font-medium text-forest">{card.title}</h3>
                          <p className="text-sm text-forest/70 mt-1">{card.desc}</p>
                        </div>

                        {card.name && (
                          <div className="bg-forest/5 px-3 py-2 rounded-lg mt-4 inline-block">
                            <span className="text-xs font-semibold text-forest/90 uppercase tracking-wider">
                              {tt("Aktiv: ", "Active: ")}
                            </span>
                            <span className="text-sm text-forest font-medium">{card.name}</span>
                          </div>
                        )}
                      </div>

                      <div className="px-6 py-4 bg-[#F6F5F2]/50 border-t border-[#eadfce]">
                        <Link
                          to={card.link}
                          className="flex items-center justify-center w-full gap-2 py-2 px-4 bg-forest text-white rounded-lg hover:bg-forest/90 transition font-medium"
                        >
                          {tt("Arbeitsbereich öffnen", "Open Workspace")}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </SiteShell>
  );
}
