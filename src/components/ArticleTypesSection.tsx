import { useState } from 'react';
import {
  BotanicalLineDivider,
  FourPointStar,
  GoldGeometricMandala,
  ParchmentCornerOrnament,
} from './BotanicalOrnaments';
import { ARTICLE_TYPES } from '../data/curriculumData';

export function ArticleTypesSection() {
  const [activeId, setActiveId] = useState<string>(ARTICLE_TYPES[0].id);
  const [artCharError, setArtCharError] = useState(false);
  const current = ARTICLE_TYPES.find((t) => t.id === activeId) ?? ARTICLE_TYPES[0];

  return (
    <section
      id="jenis-artikel"
      className="relative overflow-hidden py-16 md:py-24 border-t border-[#E7C873]/40 bg-[#4C9A2A]"
    >
      <GoldGeometricMandala className="pointer-events-none absolute -right-24 top-10 w-72 h-72 opacity-15" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F3D98B] mb-2">
              <FourPointStar className="w-3.5 h-3.5 shrink-0" color="#F3D98B" />
              <span>02 · Jenis-Jenis Artikel Ilmiah</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight [text-wrap:balance]">
              Mengenal Ragam Artikel Ilmiah &amp; Peruntukannya
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#F5F9EE] leading-relaxed">
              Setiap jenis artikel ilmiah memiliki sumber data, gaya bahasa, dan susunan bagian yang
              berbeda. Pilih jenis artikel untuk membandingkan struktur serta contoh kerangka Kelas IX.
            </p>
          </div>

          {!artCharError && (
            <img
              src="/assets/aistudio/121591279_p0_master1200-removebg-preview_1dc00236.png"
              alt="Ilustrasi pemandu materi ragam artikel ilmiah"
              referrerPolicy="no-referrer"
              onError={() => setArtCharError(true)}
              className="hidden md:block h-28 lg:h-32 w-auto object-contain shrink-0 drop-shadow-[0_6px_14px_rgba(21,51,9,0.28)]"
            />
          )}
        </div>

        {/* Selector Tabs */}
        <div
          className="flex items-center gap-1.5 p-1.5 bg-[#3B7B1F] border border-[#E7C873]/30 rounded-xl overflow-x-auto mb-8 max-w-full"
          role="tablist"
          aria-label="Pilih jenis artikel ilmiah"
        >
          {ARTICLE_TYPES.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#F6EEDB] text-[#1D2411] shadow-xs'
                    : 'text-[#ECF7E6] hover:text-white'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Detail Card */}
        <div className="relative parchment-surface border rounded-2xl p-6 sm:p-8 mb-12 text-[#1D2411]">
          <ParchmentCornerOrnament position="top-left" />
          <ParchmentCornerOrnament position="bottom-right" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-medium text-[#6F5219] italic">{current.subtitle}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1D2411] mt-1">
                  {current.name}
                </h3>
                <p className="mt-3 text-base sm:text-lg text-[#2D361C] leading-relaxed">
                  {current.purpose}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#C9A85C]/40">
                <div>
                  <h4 className="font-display text-xs font-semibold text-[#6F5219] mb-1.5">
                    Sumber Data Utama
                  </h4>
                  <p className="text-base text-[#2D361C] leading-relaxed">
                    {current.dataSource}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-xs font-semibold text-[#6F5219] mb-1.5">
                    Gaya Bahasa &amp; Sasaran Pembaca
                  </h4>
                  <p className="text-base text-[#2D361C] leading-relaxed">
                    {current.languageStyle} Sasaran: {current.targetAudience}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#C9A85C]/40">
                <h4 className="font-display text-xs font-semibold text-[#6F5219] mb-3">
                  Urutan Struktur Umum
                </h4>
                <ol className="flex flex-wrap items-center gap-y-2 gap-x-3 text-base text-[#1D2411]">
                  {current.structure.map((step, idx) => (
                    <li key={step} className="inline-flex items-center gap-2">
                      <span className="tabular-nums font-mono text-xs font-semibold text-[#2E6B15]">
                        {idx + 1}.
                      </span>
                      <span className="font-medium">{step}</span>
                      {idx < current.structure.length - 1 && (
                        <span aria-hidden="true" className="text-[#B89443] ml-1">
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right Column: Sample Snippet for Grade 9 */}
            <div className="lg:col-span-5 parchment-inset border rounded-xl p-5 sm:p-6 space-y-4">
              <p className="font-display text-xs font-semibold text-[#2E6B15]">
                Contoh Kerangka Mini Kelas IX
              </p>
              <div>
                <p className="text-xs text-[#6F5219] mb-1">Contoh Judul</p>
                <p className="font-display text-lg font-semibold text-[#1D2411] leading-snug">
                  {current.grade9TitleExample}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-[#C9A85C]/40 text-base text-[#2D361C] leading-relaxed">
                <div>
                  <span className="font-semibold text-[#1D2411]">Pembuka: </span>
                  {current.sampleSnippet.lead}
                </div>
                <div>
                  <span className="font-semibold text-[#1D2411]">Metode / Alur: </span>
                  {current.sampleSnippet.methodOrFlow}
                </div>
                <div>
                  <span className="font-semibold text-[#1D2411]">Inti Simpulan: </span>
                  {current.sampleSnippet.conclusion}
                </div>
              </div>
            </div>
          </div>
        </div>

        <BotanicalLineDivider />

        {/* Comparison Matrix Table */}
        <div className="parchment-surface border rounded-2xl overflow-hidden text-[#1D2411] mt-8">
          <div className="px-6 py-5 border-b border-[#C9A85C]/40">
            <h3 className="font-display text-xl font-semibold text-[#1D2411]">
              Tabel Perbandingan Ringkas Jenis Artikel Ilmiah
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#C9A85C]/40 bg-[#FBF6E9] font-display text-xs font-semibold text-[#6F5219]">
                  <th className="py-3.5 px-6">Jenis Artikel</th>
                  <th className="py-3.5 px-6">Sumber Data</th>
                  <th className="py-3.5 px-6">Ragam Bahasa</th>
                  <th className="py-3.5 px-6">Ciri Khas Utama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C9A85C]/30 text-base text-[#2D361C]">
                {ARTICLE_TYPES.map((item) => {
                  const selected = item.id === current.id;
                  return (
                    <tr
                      key={item.id}
                      onClick={() => setActiveId(item.id)}
                      className={`cursor-pointer transition-colors ${
                        selected ? 'bg-[#E8F1DC]' : 'hover:bg-[#FBF6E9]'
                      }`}
                    >
                      <td className="py-4 px-6 font-semibold text-[#1D2411] whitespace-nowrap">
                        {item.name}
                      </td>
                      <td className="py-4 px-6">{item.dataSource}</td>
                      <td className="py-4 px-6">{item.languageStyle}</td>
                      <td className="py-4 px-6">{item.structure.slice(0, 4).join(' · ')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
