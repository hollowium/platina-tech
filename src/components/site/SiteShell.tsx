"use client";

import { useEffect } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { HomePage } from "@/components/site/pages/HomePage";
import { ServicesPage } from "@/components/site/pages/ServicesPage";
import { WorkPage } from "@/components/site/pages/WorkPage";
import { WorkDetailPage } from "@/components/site/pages/WorkDetailPage";
import { AboutPage } from "@/components/site/pages/AboutPage";
import { ContactPage } from "@/components/site/pages/ContactPage";
import { LegalPage } from "@/components/site/pages/LegalPage";
import { ScrollUtils } from "@/components/site/ui/ScrollUtils";
import { CursorAndGrain } from "@/components/site/ui/CursorAndGrain";
import { useRoute } from "@/lib/site/store";

export function SiteShell() {
  const page = useRoute((s) => s.page);
  const caseSlug = useRoute((s) => s.caseSlug);
  const legalAnchor = useRoute((s) => s.legalAnchor);

  // Reset scroll position on page change (unless anchor handled per-page).
  useEffect(() => {
    if (page !== "services") {
      // ServicesPage handles its own anchor scroll.
      // For other pages, the store.go() already scrolled.
    }
  }, [page]);

  let content: React.ReactNode;
  switch (page) {
    case "home":
      content = <HomePage />;
      break;
    case "services":
      content = <ServicesPage />;
      break;
    case "work":
      content = <WorkPage />;
      break;
    case "work-detail":
      content = caseSlug ? <WorkDetailPage slug={caseSlug} /> : <WorkPage />;
      break;
    case "about":
      content = <AboutPage />;
      break;
    case "contact":
      content = <ContactPage />;
      break;
    case "legal":
      content = <LegalPage anchor={legalAnchor ?? "privacy"} />;
      break;
    default:
      content = <HomePage />;
  }

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ minHeight: "100dvh" }}
    >
      <CursorAndGrain />
      <ScrollUtils />
      <Header />
      <main className="flex-1" id="main">
        {content}
      </main>
      <Footer />
    </div>
  );
}
