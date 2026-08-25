"use client";

import { useMemo, useState } from "react";
import TopBar from "@/components/TopBar";
import SearchSortBar from "@/components/SearchSortBar";
import SpecialtyChips from "@/components/SpecialtyChips";
import LawyerCard from "@/components/LawyerCard";
import LanguageSelector from "@/components/LanguageSelector";
import { useRequests } from "@/lib/useRequests";
import { seedLawyerRequests } from "@/lib/seedData";
import { openPDFViewer } from "@/lib/db";
import {
  filterLawyersBySearch,
  filterLawyersBySpecialty,
  getUniqueSpecialties,
  sortLawyers,
} from "@/lib/directory";
import { useLanguage } from "@/lib/LanguageContext";
import { t } from "@/lib/i18n";
import type { SortOption } from "@/lib/types";

export default function PublicDirectoryPage() {
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("Top Rated");
  const [activeSpecialty, setActiveSpecialty] = useState("");
  const { language } = useLanguage();

  const requests = useRequests();
  const mergedRequests = useMemo(() => {
    const byId = new Map(seedLawyerRequests.map((request) => [request.id, request]));
    requests.forEach((request) => byId.set(request.id, request));
    return Array.from(byId.values());
  }, [requests]);
  const approvedLawyers = mergedRequests.filter((request) => request.status === "approved");

  const specialties = useMemo(() => getUniqueSpecialties(approvedLawyers), [approvedLawyers]);

  const visibleLawyers = useMemo(() => {
    const sorted = sortLawyers(approvedLawyers, sortBy);
    const bySpecialty = filterLawyersBySpecialty(sorted, activeSpecialty);
    return filterLawyersBySearch(bySpecialty, appliedSearch);
  }, [approvedLawyers, sortBy, activeSpecialty, appliedSearch]);

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-outline-variant bg-[#131B2E] ">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA-UIBGlsUbHH_nIL8FOP-wF61jwTzSGPdfGsOb065V3B3U3TzeUJ8IkAMt465-x6pJ8noVjsYzePZRumQ90LkZ6ImqlopQPk81rnAhzRuiMVCEssqqxFDj-iyr6_JIrD4QP3JJGk9TuR3ceLROsHK0vYHBkeOsFB9dhW9i-yL_3KU95nUp6d146v2P1whhwLwVqvZxG_5B9AgnLhUnkaW2d5FSJ3N5L8Cx3Ae4UDubnLE5EDkKG4PLhu0eYFl4SaNm0k"
              alt="Lexington & Associates Logo"
              className="h-8 w-8 object-contain"
            />
            <h1 className="font-serif text-2xl font-semibold tracking-tight text-white">
              {t("directory", language)}
            </h1>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#" className="font-bold text-white transition-colors">
              {t("directory_nav", language)}
            </a>
            <a href="#" className="px-2 py-1 text-white transition-colors  hover:bg-opacity-50 rounded">
              {t("contacts_nav", language)}
            </a>
            
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <button className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-outline-variant bg-surface py-2 md:hidden">
        <a href="#" className="flex flex-col items-center justify-center font-bold text-primary">
          <span className="material-symbols-outlined">badge</span>
          <span className="mt-1 text-sm font-semibold">{t("directory_nav", language)}</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant">
          <span className="material-symbols-outlined">contact_support</span>
          <span className="mt-1 text-sm font-semibold">{t("contacts_nav", language)}</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant">
          <span className="material-symbols-outlined">star</span>
          <span className="mt-1 text-sm font-semibold">{t("reviews_nav", language)}</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant">
          <span className="material-symbols-outlined">person</span>
          <span className="mt-1 text-sm font-semibold">{t("profile_nav", language)}</span>
        </a>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-8 pb-24 md:pb-12">
        {/* Directory Content */}
        <section>
          <div className="mb-6 border-b-2 border-slate-100 pb-6">
            <h2 className="mb-2 font-serif text-2xl font-semibold text-ink">
              {t("findLawyer", language)}
            </h2>
            <p className="text-sm text-on-surface-variant">
              Browse {approvedLawyers.length} admin-verified legal professional
              {approvedLawyers.length === 1 ? "" : "s"} ready to help with your case.
            </p>
          </div>

          <SearchSortBar
            search={search}
            onSearchChange={setSearch}
            onSearchSubmit={() => {
              setAppliedSearch(search);
            }}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          <div className="mb-6">
            <SpecialtyChips
              specialties={specialties}
              active={activeSpecialty}
              onSelect={(specialty) => setActiveSpecialty(specialty)}
            />
          </div>

          <p className="mb-4 text-sm text-on-surface-variant">
            Showing <span className="font-semibold text-on-surface">{visibleLawyers.length}</span> qualified associate
            {visibleLawyers.length === 1 ? "" : "s"}
          </p>

          {visibleLawyers.length === 0 ? (
            <div className="rounded-lg border border-outline-variant bg-surface-container-lowest py-12 text-center">
              <p className="font-medium text-on-surface-variant">
                No verified lawyers match your search right now.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleLawyers.map((lawyer) => (
                <LawyerCard key={lawyer.id} lawyer={lawyer} onViewCV={openPDFViewer} />
              ))}
            </div>
          )}
        </section>

        {/* CTA Section */}
        <section className="relative mt-20 overflow-hidden rounded-xl bg-primary-container px-8 py-16">
          <div className="relative z-10 max-w-2xl">
            <h2 className="mb-6 font-serif text-5xl font-bold text-on-primary">
              Need expert legal counsel tailored to your specific case?
            </h2>
            <p className="mb-8 text-lg text-on-tertiary-container">
              Schedule a private consultation with our managing partners to discuss your legal strategy in confidence.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-md bg-secondary px-8 py-4 text-sm font-semibold text-on-secondary transition-colors hover:bg-on-secondary-fixed-variant">
                Request Consultation
              </button>
              <button className="rounded-md border border-on-tertiary-container px-8 py-4 text-sm font-semibold text-on-primary transition-colors hover:bg-surface-container/10">
                Learn About Our Fees
              </button>
            </div>
          </div>
          <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/2 overflow-hidden opacity-10 md:block">
            <span className="material-symbols-outlined absolute -right-20 -top-20 text-[400px]" style={{ fontVariationSettings: "'wght' 100" }}>
              gavel
            </span>
          </div>
        </section>
      </main>

      {/* <Footer /> */}
    </div>
  );
}