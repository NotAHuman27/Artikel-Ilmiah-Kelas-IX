import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import {
  FourPointStar,
  GlowingLeafVine,
  ParchmentCornerOrnament,
} from './BotanicalOrnaments';
import {
  ANATOMY_SECTIONS,
  LANGUAGE_RULES,
  SENTENCE_COMPARISONS,
} from '../data/curriculumData';

export function StandardsRulesSection() {
  const [activeTab, setActiveTab] = useState<'anatomi' | 'kebahasaan' | 'latihan'>('anatomi');
  const [selectedAnatomyId, setSelectedAnatomyId] = useState<string>(ANATOMY_SECTIONS[0].id);
  const [showCorrectMap, setShowCorrectMap] = useState<Record<string, boolean>>({});

  const activeAnatomy =
    ANATOMY_SECTIONS.find((s) => s.id === selectedAnatomyId) ?? ANATOMY_SECTIONS[0];

  const toggleSentence = (id: string) => {
    setShowCorrectMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="kaidah-baku"
      className="relative overflow-hidden py-16 md:py-24 border-t border-[#E7C873]/40 bg-[#4C9A2A]"
    >
      <GlowingLeafVine className="pointer-events-none hidden lg:block absolute bottom-0 left-0 w-44 h-44 opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F3D98B] mb-2">
              <FourPointStar className="w-3.5 h-3.5 shrink-0" color="#F3D98B" />
              <span>03 · Kaidah &amp; Aturan Baku</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight [text-wrap:balance]">
              Anatomi Penulisan &amp; Kaidah Kebahasaan EYD V
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#F5F9EE] leading-relaxed max-w-2xl">
              Pelajari aturan baku penyusunan bagian artikel ilmiah dari judul hingga daftar pustaka,
              kaidah kata baku KBBI, serta perbaikan kalimat yang sering keliru di tingkat Kelas IX.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div
              className="flex items-center gap-1 p-1 bg-[#3B7B1F] border border-[#E7C873]/30 rounded-xl w-fit"
              role="tablist"
              aria-label="Bagian kaidah artikel ilmiah"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'anatomi'}
                onClick={() => setActiveTab('anatomi')}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'anatomi'
                    ? 'bg-[#F6EEDB] text-[#1D2411] shadow-xs'
                    : 'text-[#ECF7E6] hover:text-white'
                }`}
              >
                Anatomi Baku
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'kebahasaan'}
                onClick={() => setActiveTab('kebahasaan')}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'kebahasaan'
                    ? 'bg-[#F6EEDB] text-[#1D2411] shadow-xs'
                    : 'text-[#ECF7E6] hover:text-white'
                }`}
              >
                Kaidah Bahasa
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'latihan'}
                onClick={() => setActiveTab('latihan')}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'latihan'
                    ? 'bg-[#F6EEDB] text-[#1D2411] shadow-xs'
                    : 'text-[#ECF7E6] hover:text-white'
                }`}
              >
                Uji Kalimat
              </button>
            </div>
          </div>
        </div>

        {/* TAB 1: ANATOMI ARTIKEL BAKU */}
        {activeTab === 'anatomi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 divide-y divide-[#C9A85C]/40 border border-[#C9A85C]/65 rounded-2xl overflow-hidden parchment-surface">
              {ANATOMY_SECTIONS.map((sec) => {
                const active = sec.id === activeAnatomy.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedAnatomyId(sec.id)}
                    className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors ${
                      active
                        ? 'bg-[#153309] text-white'
                        : 'text-[#1D2411] hover:bg-[#EFE2C6]/65'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          active ? 'text-[#F3D98B]' : 'text-[#2E6B15]'
                        }`}
                      >
                        {sec.order}.
                      </span>
                      <span className="font-display font-medium text-sm sm:text-base truncate">
                        {sec.title}
                      </span>
                    </div>
                    <span
                      className={`text-xs whitespace-nowrap shrink-0 ${
                        active ? 'text-[#E4F5DC]' : 'text-[#6F5219]'
                      }`}
                    >
                      {sec.lengthGuide.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative lg:col-span-7 parchment-surface border rounded-2xl p-6 sm:p-8 text-[#1D2411]">
              <ParchmentCornerOrnament position="top-right" />
              <ParchmentCornerOrnament position="bottom-right" />

              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C9A85C]/40">
                <span className="font-mono text-xs font-semibold text-[#2E6B15] tabular-nums">
                  Bagian {activeAnatomy.order} dari 07
                </span>
                <span className="text-sm text-[#6F5219] tabular-nums">
                  Takaran ideal: {activeAnatomy.lengthGuide}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1D2411] mt-5">
                {activeAnatomy.title}
              </h3>

              <p className="mt-3 text-base sm:text-lg text-[#2D361C] leading-relaxed">
                {activeAnatomy.rule}
              </p>

              <div className="mt-6 p-5 parchment-inset border rounded-xl">
                <p className="font-display text-xs font-semibold text-[#6F5219] mb-2">
                  Contoh Penulisan Baku (Kelas IX)
                </p>
                <p className="text-base sm:text-lg text-[#1D2411] leading-relaxed font-medium">
                  {activeAnatomy.example}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: KAIDAH KEBAHASAAN */}
        {activeTab === 'kebahasaan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LANGUAGE_RULES.map((rule) => (
              <article
                key={rule.id}
                className="relative parchment-surface border rounded-2xl p-6 flex flex-col justify-between text-[#1D2411]"
              >
                <ParchmentCornerOrnament position="top-right" />
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1D2411] pr-8">
                    {rule.title}
                  </h3>
                  <p className="mt-2.5 text-base text-[#2D361C] leading-relaxed">
                    {rule.explanation}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#C9A85C]/40 space-y-2.5 text-base">
                  <div className="flex items-start gap-2 text-[#1E5B0C]">
                    <CheckCircle2 className="w-4 h-4 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-semibold">Tepat: </span>
                      <span className="text-[#1D2411]">{rule.doExample}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-[#BE123C]">
                    <XCircle className="w-4 h-4 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-semibold">Hindari: </span>
                      <span className="text-[#2D361C]">{rule.dontExample}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 3: UJI PERBAIKAN KALIMAT INTERAKTIF */}
        {activeTab === 'latihan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SENTENCE_COMPARISONS.map((item) => {
              const revealed = Boolean(showCorrectMap[item.id]);
              return (
                <div
                  key={item.id}
                  className="relative parchment-surface border rounded-2xl p-6 flex flex-col justify-between text-[#1D2411]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-display text-xs font-semibold text-[#2E6B15]">
                        {item.topic}
                      </span>
                      <span className="text-xs sm:text-sm text-[#6F5219]">
                        {revealed ? 'Versi Baku (EYD V)' : 'Kalimat Awal (Perlu Perbaikan)'}
                      </span>
                    </div>

                    <div className="p-4 parchment-inset border rounded-xl">
                      {!revealed ? (
                        <div className="flex items-start gap-2.5">
                          <XCircle
                            className="w-4 h-4 text-[#BE123C] mt-1.5 shrink-0"
                            aria-hidden="true"
                          />
                          <p className="text-base sm:text-lg text-[#1D2411] leading-relaxed">
                            {item.incorrect}
                          </p>
                        </div>
                      ) : (
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#2E6B15] mt-1.5 shrink-0"
                            aria-hidden="true"
                          />
                          <p className="text-base sm:text-lg text-[#1D2411] font-medium leading-relaxed">
                            {item.correct}
                          </p>
                        </div>
                      )}
                    </div>

                    {revealed && (
                      <p className="mt-3 text-sm sm:text-base text-[#4A5536] leading-relaxed">
                        <span className="font-semibold text-[#1D2411]">Alasan perbaikan: </span>
                        {item.reason}
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => toggleSentence(item.id)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                        revealed
                          ? 'parchment-inset border border-[#C9A85C]/60 text-[#1D2411] hover:bg-[#EFE2C6]'
                          : 'bg-[#2E6B15] text-white border border-[#E7C873]/40 hover:bg-[#235410]'
                      }`}
                    >
                      {revealed ? 'Lihat Kalimat Salah' : 'Tampilkan Perbaikan Baku'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
