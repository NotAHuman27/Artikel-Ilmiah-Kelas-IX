import { useEffect, useState } from 'react';
import { ArrowDownRight, BookOpen } from 'lucide-react';
import {
  BotanicalLineDivider,
  FourPointStar,
  MagicSparkleField,
} from './components/BotanicalOrnaments';
import { ConceptMapSection } from './components/ConceptMapSection';
import { ArticleTypesSection } from './components/ArticleTypesSection';
import { StandardsRulesSection } from './components/StandardsRulesSection';
import { BibliographySection } from './components/BibliographySection';
import { QuizSection } from './components/QuizSection';
import type { CitationInput } from './utils/citationFormatter';

interface SavedEntry {
  id: string;
  input: CitationInput;
}

const STORAGE_KEYS = {
  mastered: 'karya_ilmiah_ix_mastered',
  savedBib: 'karya_ilmiah_ix_saved_bib',
  bestScore: 'karya_ilmiah_ix_best_score',
};

const INITIAL_SAVED_BIB: SavedEntry[] = [
  {
    id: 'starter-1',
    input: {
      sourceType: 'book',
      authors: 'Gorys Keraf',
      year: '2010',
      title: 'Argumentasi dan Narasi',
      publisherOrContainer: 'Gramedia Pustaka Utama',
      city: 'Jakarta',
      volume: '',
      issue: '',
      pages: '45',
      urlOrDoi: '',
      accessDate: '',
    },
  },
  {
    id: 'starter-2',
    input: {
      sourceType: 'journal',
      authors: 'Siti Rahmawati; Agus Pratama',
      year: '2024',
      title: 'Pemanfaatan kompos limbah organik kantin sekolah untuk pertumbuhan sawi',
      publisherOrContainer: 'Jurnal Pendidikan IPA Indonesia',
      city: 'Semarang',
      volume: '13',
      issue: '2',
      pages: '112-120',
      urlOrDoi: '10.15294/jpii.v13i2.45120',
      accessDate: '',
    },
  },
];

export default function App() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [emblemImgError, setEmblemImgError] = useState(false);

  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.mastered);
      return raw ? (JSON.parse(raw) as string[]) : ['artikel-ilmiah'];
    } catch {
      return ['artikel-ilmiah'];
    }
  });

  const [savedEntries, setSavedEntries] = useState<SavedEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.savedBib);
      return raw ? (JSON.parse(raw) as SavedEntry[]) : INITIAL_SAVED_BIB;
    } catch {
      return INITIAL_SAVED_BIB;
    }
  });

  const [bestScore, setBestScore] = useState<number | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.bestScore);
      return raw !== null ? Number(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(masteredIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.savedBib, JSON.stringify(savedEntries));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedEntries]);

  useEffect(() => {
    if (bestScore !== null) {
      try {
        localStorage.setItem(STORAGE_KEYS.bestScore, String(bestScore));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [bestScore]);

  const handleToggleMastered = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetMastered = () => {
    setMasteredIds([]);
  };

  const handleAddEntry = (input: CitationInput) => {
    const newEntry: SavedEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      input,
    };
    setSavedEntries((prev) => [...prev, newEntry]);
  };

  const handleRemoveEntry = (id: string) => {
    setSavedEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearEntries = () => {
    setSavedEntries([]);
  };

  const handleSaveScore = (score: number) => {
    setBestScore((prev) => (prev === null ? score : Math.max(prev, score)));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#4C9A2A] text-white">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#4C9A2A]/95 backdrop-blur-sm border-b border-[#E7C873]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#beranda"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Karya Ilmiah IX
          </a>

          {/* Zone 2: 5 single-line text nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-base font-medium text-[#F5F9EE]"
          >
            <a
              href="#peta-konsep"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Peta Konsep
            </a>
            <a
              href="#jenis-artikel"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Jenis Artikel
            </a>
            <a
              href="#kaidah-baku"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kaidah Baku
            </a>
            <a
              href="#daftar-pustaka"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Daftar Pustaka
            </a>
            <a
              href="#latihan"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Latihan
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('generator-pustaka')}
              className="px-4 py-2 text-sm font-medium text-[#1D2411] bg-[#F6EEDB] border border-[#E7C873]/70 rounded-xl hover:bg-[#EFE2C6] transition-colors whitespace-nowrap shrink-0"
            >
              Generator Pustaka
            </button>
          </div>
        </div>
      </header>

      <main id="beranda" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-14 md:py-24 bg-[#4C9A2A]">
          <MagicSparkleField />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F3D98B] mb-3">
                  <FourPointStar className="w-3.5 h-3.5 shrink-0" color="#F3D98B" glowColor="#F3D98B" />
                  <span>Bahasa Indonesia &amp; Riset Pelajar · Kelas IX SMP/MTs</span>
                </p>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.15] [text-wrap:balance]">
                  Panduan Lengkap Artikel Ilmiah &amp; Daftar Pustaka Baku
                </h1>

                <p className="mt-5 text-lg sm:text-xl text-[#F5F9EE] leading-relaxed max-w-xl">
                  Pelajari peta konsep karya ilmiah, perbedaan setiap jenis artikel, aturan baku
                  EYD Edisi V, hingga praktik menyusun daftar pustaka sesuai standar APA 7, MLA 9,
                  Chicago 17, Vancouver, dan IEEE.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('peta-konsep')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-base font-medium rounded-xl bg-[#153309] text-white border border-[#E7C873]/50 hover:bg-[#1E470E] transition-colors whitespace-nowrap"
                  >
                    Jelajahi Peta Konsep
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#daftar-pustaka"
                    className="px-4 py-3 text-base font-medium text-[#F3D98B] underline underline-offset-4 hover:text-white whitespace-nowrap"
                  >
                    Buka Panduan Daftar Pustaka
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#E7C873]/60 bg-[#3B7B1F] shadow-lg">
                  {!heroImgError ? (
                    <img
                      src="/src/assets/images/hero_academic_study_1797218538188.jpg"
                      alt="Meja belajar dengan buku catatan diagram ilmiah dan naskah artikel penelitian"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#3B7B1F]">
                      <BookOpen className="w-10 h-10 text-[#F3D98B] mb-3" aria-hidden="true" />
                      <p className="font-display text-lg font-medium text-white">
                        Laboratorium Literasi Ilmiah Kelas IX
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-10">
              {!emblemImgError ? (
                <div className="flex items-center justify-center gap-4 py-1">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E7C873]/55 to-[#E7C873]" />
                  <img
                    src="/assets/aistudio/Sumeru_Emblem_Night_f5a8a9c8.png"
                    alt="Emblem pohon pengetahuan bercorak emas"
                    referrerPolicy="no-referrer"
                    onError={() => setEmblemImgError(true)}
                    className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0 drop-shadow-[0_0_12px_rgba(243,217,139,0.45)]"
                  />
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E7C873]/55 to-[#E7C873]" />
                </div>
              ) : (
                <BotanicalLineDivider />
              )}
            </div>

            {/* Full-width 4-column Summary Strip below hero split */}
            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F3D98B] tabular-nums">
                  11 Simpul
                </p>
                <p className="text-sm sm:text-base text-[#F1FAEC] mt-1">
                  Peta konsep interaktif yang dapat ditandai selesai
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F3D98B] tabular-nums">
                  5 Jenis Artikel
                </p>
                <p className="text-sm sm:text-base text-[#F1FAEC] mt-1">
                  Penelitian, konseptual, populer, tinjauan, &amp; KIR
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F3D98B] tabular-nums">
                  6 Gaya Pustaka
                </p>
                <p className="text-sm sm:text-base text-[#F1FAEC] mt-1">
                  APA 7, MLA 9, Chicago 17, Vancouver, IEEE, &amp; EYD V
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F3D98B] tabular-nums">
                  8 Soal Evaluasi
                </p>
                <p className="text-sm sm:text-base text-[#F1FAEC] mt-1">
                  Latihan kaidah baku dan format sitasi Kelas IX
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Peta Konsep Interaktif */}
        <ConceptMapSection
          masteredIds={masteredIds}
          onToggleMastered={handleToggleMastered}
          onResetMastered={handleResetMastered}
        />

        {/* Section 2: Penjelasan Jenis-Jenis Artikel Ilmiah */}
        <ArticleTypesSection />

        {/* Section 3: Kaidah & Aturan Baku */}
        <StandardsRulesSection />

        {/* Section 4: Panduan & Generator Daftar Pustaka */}
        <BibliographySection
          savedEntries={savedEntries}
          onAddEntry={handleAddEntry}
          onRemoveEntry={handleRemoveEntry}
          onClearEntries={handleClearEntries}
        />

        {/* Section 5: Uji Pemahaman Kelas IX */}
        <QuizSection bestScore={bestScore} onSaveScore={handleSaveScore} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E7C873]/40 bg-[#4C9A2A] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm sm:text-base text-[#F1FAEC]">
          <p>
            <span className="font-display font-semibold text-[#F3D98B]">Karya Ilmiah IX</span> — Referensi
            Penulisan Artikel Ilmiah &amp; Daftar Pustaka Baku untuk Siswa SMP/MTs.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#peta-konsep" className="hover:text-[#F3D98B] transition-colors">
              Peta Konsep
            </a>
            <a href="#jenis-artikel" className="hover:text-[#F3D98B] transition-colors">
              Jenis Artikel
            </a>
            <a href="#kaidah-baku" className="hover:text-[#F3D98B] transition-colors">
              Kaidah Baku
            </a>
            <a href="#daftar-pustaka" className="hover:text-[#F3D98B] transition-colors">
              Daftar Pustaka
            </a>
            <a href="#latihan" className="hover:text-[#F3D98B] transition-colors">
              Latihan
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
