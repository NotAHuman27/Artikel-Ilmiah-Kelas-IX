import { useMemo, useState } from 'react';
import { BookOpen, Check, Copy, Plus, Trash2 } from 'lucide-react';
import {
  BotanicalLineDivider,
  FourPointStar,
  GoldGeometricMandala,
  ParchmentCornerOrnament,
} from './BotanicalOrnaments';
import { CITATION_STYLES_INFO, SOURCE_MATRIX } from '../data/curriculumData';
import {
  type CitationInput,
  type CitationStyle,
  type FormattedSegment,
  type SourceType,
  generateCitations,
} from '../utils/citationFormatter';

interface SavedEntry {
  id: string;
  input: CitationInput;
}

interface BibliographySectionProps {
  savedEntries: SavedEntry[];
  onAddEntry: (input: CitationInput) => void;
  onRemoveEntry: (id: string) => void;
  onClearEntries: () => void;
}

const DEFAULT_INPUT: CitationInput = {
  sourceType: 'book',
  authors: 'Dr. Budi Santoso, M.Pd.; Dewi Lestari',
  year: '2024',
  title: 'Panduan Riset Sederhana untuk Pelajar SMP',
  publisherOrContainer: 'Pustaka Pelajar',
  city: 'Bandung',
  volume: '',
  issue: '',
  pages: '42',
  urlOrDoi: '',
  accessDate: '12 Oktober 2024',
};

const PRESETS: Record<SourceType, CitationInput> = {
  book: DEFAULT_INPUT,
  journal: {
    sourceType: 'journal',
    authors: 'Siti Rahmawati',
    year: '2024',
    title: 'Efektivitas kompos daun kering terhadap pertumbuhan tanaman sawi',
    publisherOrContainer: 'Jurnal Pendidikan IPA Indonesia',
    city: 'Semarang',
    volume: '13',
    issue: '2',
    pages: '112-120',
    urlOrDoi: '10.15294/jpii.v13i2.45120',
    accessDate: '12 Oktober 2024',
  },
  website: {
    sourceType: 'website',
    authors: 'Badan Riset dan Inovasi Nasional',
    year: '2024',
    title: 'Mengenal energi terbarukan dari limbah organik sekolah',
    publisherOrContainer: 'Situs Resmi BRIN',
    city: 'Jakarta',
    volume: '',
    issue: '',
    pages: '',
    urlOrDoi: 'https://brin.go.id/energi-organik',
    accessDate: '15 Oktober 2024',
  },
  thesis: {
    sourceType: 'thesis',
    authors: 'Nadia Putri Pratama',
    year: '2024',
    title: 'Rancang bangun penyaring air sederhana berbahan arang aktif',
    publisherOrContainer: 'SMP Negeri 1 Yogyakarta',
    city: 'Yogyakarta',
    volume: '',
    issue: '',
    pages: '',
    urlOrDoi: '',
    accessDate: '15 Oktober 2024',
  },
};

const STYLE_LABELS: Record<CitationStyle, string> = {
  apa7: 'APA 7',
  mla9: 'MLA 9',
  chicago: 'Chicago 17',
  vancouver: 'Vancouver',
  ieee: 'IEEE',
};

function RichCitation({ segments }: { segments: FormattedSegment[] }) {
  return (
    <>
      {segments.map((seg, i) =>
        seg.italic ? (
          <em key={i} className="italic">
            {seg.text}
          </em>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </>
  );
}

export function BibliographySection({
  savedEntries,
  onAddEntry,
  onRemoveEntry,
  onClearEntries,
}: BibliographySectionProps) {
  const [activeGuideId, setActiveGuideId] =
    useState<(typeof CITATION_STYLES_INFO)[number]['id']>('apa7');
  const [matrixSourceId, setMatrixSourceId] = useState<string>(SOURCE_MATRIX[0].id);
  const [formInput, setFormInput] = useState<CitationInput>(DEFAULT_INPUT);
  const [previewStyle, setPreviewStyle] = useState<CitationStyle>('apa7');
  const [savedListStyle, setSavedListStyle] = useState<CitationStyle>('apa7');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);
  const [genCharError, setGenCharError] = useState(false);

  const activeGuide =
    CITATION_STYLES_INFO.find((g) => g.id === activeGuideId) ?? CITATION_STYLES_INFO[0];
  const activeMatrix =
    SOURCE_MATRIX.find((m) => m.id === matrixSourceId) ?? SOURCE_MATRIX[0];

  const generatedAll = useMemo(() => generateCitations(formInput, 1), [formInput]);
  const activeGenerated = generatedAll[previewStyle];

  const sortedSavedResults = useMemo(() => {
    const isNumeric = savedListStyle === 'vancouver' || savedListStyle === 'ieee';
    const mapped = savedEntries.map((entry, idx) => ({
      id: entry.id,
      result: generateCitations(entry.input, idx + 1)[savedListStyle],
    }));
    if (isNumeric) {
      return mapped;
    }
    return [...mapped].sort((a, b) => a.result.sortKey.localeCompare(b.result.sortKey, 'id'));
  }, [savedEntries, savedListStyle]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyAllSaved = () => {
    const allText = sortedSavedResults.map((item) => item.result.plainText).join('\n');
    handleCopy(allText, 'copy-all');
  };

  return (
    <section
      id="daftar-pustaka"
      className="relative overflow-hidden py-16 md:py-24 border-t border-[#E7C873]/40 bg-[#4C9A2A]"
    >
      <GoldGeometricMandala className="pointer-events-none absolute -right-24 top-12 w-80 h-80 opacity-15" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header + Editorial Library Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F3D98B] mb-2">
              <FourPointStar className="w-3.5 h-3.5 shrink-0" color="#F3D98B" />
              <span>04 · Panduan &amp; Generator Daftar Pustaka</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight [text-wrap:balance]">
              Aturan Penulisan Daftar Pustaka Baku (APA 7, MLA 9, Chicago, Vancouver &amp; Lainnya)
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#F5F9EE] leading-relaxed">
              Setiap gaya selingkung memiliki aturan tanda baca, pembalikan nama, huruf miring, serta
              urutan daftar yang khas. Pahami aturan lengkapnya lalu praktikkan langsung di
              generator otomatis di bawah ini.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E7C873]/30 text-sm sm:text-base">
              <div>
                <p className="font-display font-semibold text-[#F3D98B]">Tanpa Gelar</p>
                <p className="text-sm text-[#ECF7E6] mt-1">
                  Gelar akademik (Dr., Prof., S.Pd.) wajib dihapus dari nama penulis.
                </p>
              </div>
              <div>
                <p className="font-display font-semibold text-[#F3D98B]">Indentasi Gantung</p>
                <p className="text-sm text-[#ECF7E6] mt-1">
                  Baris kedua dan seterusnya menjorok ke dalam sekitar 1,25 cm.
                </p>
              </div>
              <div>
                <p className="font-display font-semibold text-[#F3D98B]">Satu Gaya Konsisten</p>
                <p className="text-sm text-[#ECF7E6] mt-1">
                  Jangan mencampur gaya alfabetis (APA) dengan numerik (Vancouver).
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[240px] rounded-2xl overflow-hidden border border-[#E7C873]/60 bg-[#3B7B1F] shadow-lg">
              {!imgError ? (
                <img
                  src="/src/assets/images/editorial_library_research_1797218540761.jpg"
                  alt="Buku referensi dan kartu catatan daftar pustaka di meja perpustakaan"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#3B7B1F]">
                  <BookOpen className="w-8 h-8 text-[#F3D98B] mb-2" aria-hidden="true" />
                  <p className="font-display text-sm font-medium text-white">
                    Arsip Referensi &amp; Kaidah Bibliografi
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sub-part A: Panduan Lengkap Setiap Gaya */}
        <div className="relative parchment-surface border rounded-2xl p-6 sm:p-8 text-[#1D2411]">
          <ParchmentCornerOrnament position="top-left" />
          <ParchmentCornerOrnament position="top-right" />

          <div className="mb-6">
            <h3 className="font-display text-2xl font-semibold text-[#1D2411]">
              Aturan Baku Masing-Masing Gaya Daftar Pustaka
            </h3>
            <p className="text-base text-[#4A5536] mt-1">
              Pilih gaya sitasi untuk melihat bidang ilmu pengguna, tata cara nama penulis, judul, dan
              kutipan dalam teks.
            </p>
          </div>

          <div
            className="flex items-center gap-1.5 p-1 bg-[#E8DEC3] border border-[#C9A85C]/40 rounded-xl overflow-x-auto mb-6 max-w-full"
            role="tablist"
            aria-label="Pilih gaya daftar pustaka"
          >
            {CITATION_STYLES_INFO.map((guide) => {
              const active = guide.id === activeGuide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGuideId(guide.id)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#153309] text-white shadow-xs'
                      : 'text-[#3F4A2B] hover:text-[#1D2411]'
                  }`}
                >
                  {guide.name}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#2E6B15]">{activeGuide.discipline}</p>
                <h4 className="font-display text-2xl font-semibold text-[#1D2411] mt-1">
                  {activeGuide.fullName}
                </h4>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#C9A85C]/40 text-base">
                <div>
                  <dt className="font-display text-xs font-semibold text-[#6F5219] mb-1">
                    Urutan Daftar
                  </dt>
                  <dd className="text-[#2D361C] leading-relaxed">{activeGuide.orderRule}</dd>
                </div>
                <div>
                  <dt className="font-display text-xs font-semibold text-[#6F5219] mb-1">
                    Penulisan Nama Penulis
                  </dt>
                  <dd className="text-[#2D361C] leading-relaxed">{activeGuide.authorRule}</dd>
                </div>
                <div>
                  <dt className="font-display text-xs font-semibold text-[#6F5219] mb-1">
                    Format Judul Karya
                  </dt>
                  <dd className="text-[#2D361C] leading-relaxed">{activeGuide.titleRule}</dd>
                </div>
                <div>
                  <dt className="font-display text-xs font-semibold text-[#6F5219] mb-1">
                    Kutipan dalam Teks (In-Text)
                  </dt>
                  <dd className="text-[#2D361C] leading-relaxed">{activeGuide.inTextRule}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5 parchment-inset border rounded-xl p-5 sm:p-6">
              <h5 className="font-display text-xs font-semibold text-[#6F5219] mb-3">
                Ciri Wajib yang Harus Diingat
              </h5>
              <ul className="space-y-3">
                {activeGuide.keyCharacteristics.map((char, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-base text-[#2D361C] leading-relaxed"
                  >
                    <span className="font-mono text-xs font-semibold text-[#2E6B15] mt-1.5 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{char}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sub-part B: Perbandingan Langsung Antar Gaya */}
        <div className="relative parchment-surface border rounded-2xl p-6 sm:p-8 text-[#1D2411]">
          <ParchmentCornerOrnament position="bottom-left" />
          <ParchmentCornerOrnament position="bottom-right" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1D2411]">
                Perbandingan Langsung 5 Gaya dari Satu Sumber yang Sama
              </h3>
              <p className="text-base text-[#4A5536] mt-1">
                Pilih jenis sumber di sebelah kanan untuk melihat perbedaan tanda baca, huruf
                miring, dan posisi tahun.
              </p>
            </div>
            <div
              className="flex items-center gap-1 p-1 bg-[#E8DEC3] border border-[#C9A85C]/40 rounded-xl overflow-x-auto max-w-full w-fit"
              role="tablist"
              aria-label="Pilih contoh jenis sumber"
            >
              {SOURCE_MATRIX.map((item) => {
                const active = item.id === activeMatrix.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMatrixSourceId(item.id)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#153309] text-white shadow-xs'
                        : 'text-[#3F4A2B] hover:text-[#1D2411]'
                    }`}
                  >
                    {item.sourceType}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#2D361C] parchment-inset border rounded-xl px-4 py-3 mb-6">
            <span className="font-semibold text-[#1D2411]">Data Sumber: </span>
            {activeMatrix.description}
          </p>

          <div className="divide-y divide-[#C9A85C]/40 border border-[#C9A85C]/50 rounded-xl overflow-hidden">
            {(
              [
                ['APA 7th Edition', activeMatrix.apa7],
                ['MLA 9th Edition', activeMatrix.mla9],
                ['Chicago 17th Style', activeMatrix.chicago],
                ['Vancouver Style', activeMatrix.vancouver],
                ['IEEE Style', activeMatrix.ieee],
              ] as const
            ).map(([label, data]) => (
              <div
                key={label}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 sm:p-5 bg-[#FBF6E9] items-start"
              >
                <div className="md:col-span-3">
                  <p className="font-display text-sm font-semibold text-[#1D2411]">{label}</p>
                  <p className="font-mono text-xs text-[#6F5219] mt-1">
                    Sitasi teks: {data.inText}
                  </p>
                </div>
                <div className="md:col-span-9 font-mono text-xs sm:text-sm text-[#1D2411] leading-relaxed hanging-indent">
                  {data.formatted}
                </div>
              </div>
            ))}
          </div>
        </div>

        <BotanicalLineDivider />

        {/* Sub-part C: Generator Daftar Pustaka Interaktif */}
        <div
          id="generator-pustaka"
          className="relative parchment-surface border rounded-2xl p-6 sm:p-8 text-[#1D2411]"
        >
          <ParchmentCornerOrnament position="top-left" />
          <ParchmentCornerOrnament position="top-right" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#C9A85C]/40 mb-8">
            <div className="flex items-center gap-5">
              {!genCharError && (
                <img
                  src="/assets/aistudio/123729620_p1-removebg-preview_0632007e.png"
                  alt="Ilustrasi pemandu praktik daftar pustaka"
                  referrerPolicy="no-referrer"
                  onError={() => setGenCharError(true)}
                  className="hidden sm:block h-24 md:h-28 w-auto object-contain shrink-0 drop-shadow-[0_4px_10px_rgba(29,36,17,0.16)]"
                />
              )}
              <div>
                <p className="font-display text-xs font-semibold text-[#2E6B15] mb-1">
                  Laboratorium Praktik Siswa Kelas IX
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1D2411]">
                  Generator Daftar Pustaka Otomatis
                </h3>
                <p className="text-base text-[#4A5536] mt-1">
                  Masukkan data sumber bacaanmu (meski masih tertulis gelar akademik, sistem akan
                  membersihkannya otomatis sesuai kaidah baku) lalu simpan ke daftar pustakamu.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['book', 'Contoh Buku'],
                  ['journal', 'Contoh Jurnal'],
                  ['website', 'Contoh Website'],
                  ['thesis', 'Contoh Karya Ilmiah'],
                ] as [SourceType, string][]
              ).map(([typeKey, label]) => (
                <button
                  key={typeKey}
                  type="button"
                  onClick={() => setFormInput(PRESETS[typeKey])}
                  className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-[#C9A85C]/60 parchment-inset text-[#1D2411] hover:bg-[#EFE2C6] transition-colors whitespace-nowrap shrink-0"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onAddEntry(formInput);
              }}
              className="lg:col-span-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="source-type"
                    className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                  >
                    Jenis Sumber
                  </label>
                  <select
                    id="source-type"
                    value={formInput.sourceType}
                    onChange={(e) =>
                      setFormInput((prev) => ({
                        ...prev,
                        sourceType: e.target.value as SourceType,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                  >
                    <option value="book">Buku Cetak / E-Book</option>
                    <option value="journal">Artikel Jurnal Ilmiah</option>
                    <option value="website">Artikel Situs Web Resmi</option>
                    <option value="thesis">Laporan KIR / Skripsi / Karya Ilmiah</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pub-year"
                    className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                  >
                    Tahun Terbit
                  </label>
                  <input
                    id="pub-year"
                    type="text"
                    value={formInput.year}
                    onChange={(e) =>
                      setFormInput((prev) => ({ ...prev, year: e.target.value }))
                    }
                    placeholder="2024"
                    className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="authors-input"
                  className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                >
                  Nama Penulis (pisahkan beberapa penulis dengan tanda titik koma ;)
                </label>
                <input
                  id="authors-input"
                  type="text"
                  value={formInput.authors}
                  onChange={(e) =>
                    setFormInput((prev) => ({ ...prev, authors: e.target.value }))
                  }
                  placeholder="Contoh: Budi Santoso; Dewi Lestari"
                  className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                />
                {activeGenerated.strippedTitles && (
                  <p className="mt-1.5 text-sm text-[#1E5B0C]">
                    Gelar akademik terdeteksi pada nama penulis dan otomatis dihilangkan pada hasil
                    daftar pustaka sesuai aturan baku.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="title-input"
                  className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                >
                  Judul Buku / Artikel / Laman
                </label>
                <input
                  id="title-input"
                  type="text"
                  value={formInput.title}
                  onChange={(e) =>
                    setFormInput((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="Judul lengkap sumber rujukan"
                  className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="container-input"
                    className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                  >
                    {formInput.sourceType === 'book'
                      ? 'Nama Penerbit'
                      : formInput.sourceType === 'journal'
                      ? 'Nama Jurnal'
                      : formInput.sourceType === 'website'
                      ? 'Nama Situs / Lembaga'
                      : 'Nama Sekolah / Universitas'}
                  </label>
                  <input
                    id="container-input"
                    type="text"
                    value={formInput.publisherOrContainer}
                    onChange={(e) =>
                      setFormInput((prev) => ({
                        ...prev,
                        publisherOrContainer: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="city-input"
                    className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                  >
                    Kota Terbit
                  </label>
                  <input
                    id="city-input"
                    type="text"
                    value={formInput.city}
                    onChange={(e) =>
                      setFormInput((prev) => ({ ...prev, city: e.target.value }))
                    }
                    placeholder="Jakarta / Bandung"
                    className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                  />
                </div>
              </div>

              {formInput.sourceType === 'journal' && (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="vol-input"
                      className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                    >
                      Volume
                    </label>
                    <input
                      id="vol-input"
                      type="text"
                      value={formInput.volume}
                      onChange={(e) =>
                        setFormInput((prev) => ({ ...prev, volume: e.target.value }))
                      }
                      placeholder="13"
                      className="w-full px-3 py-2 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="issue-input"
                      className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                    >
                      Nomor / Isu
                    </label>
                    <input
                      id="issue-input"
                      type="text"
                      value={formInput.issue}
                      onChange={(e) =>
                        setFormInput((prev) => ({ ...prev, issue: e.target.value }))
                      }
                      placeholder="2"
                      className="w-full px-3 py-2 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pages-input"
                      className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                    >
                      Halaman
                    </label>
                    <input
                      id="pages-input"
                      type="text"
                      value={formInput.pages}
                      onChange={(e) =>
                        setFormInput((prev) => ({ ...prev, pages: e.target.value }))
                      }
                      placeholder="112-120"
                      className="w-full px-3 py-2 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="url-input"
                    className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                  >
                    DOI atau URL Tautan (opsional)
                  </label>
                  <input
                    id="url-input"
                    type="text"
                    value={formInput.urlOrDoi}
                    onChange={(e) =>
                      setFormInput((prev) => ({ ...prev, urlOrDoi: e.target.value }))
                    }
                    placeholder="https://... atau 10.15294/..."
                    className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="access-input"
                    className="block text-sm font-semibold text-[#2D361C] mb-1.5"
                  >
                    {formInput.sourceType === 'website'
                      ? 'Tanggal Diakses'
                      : 'Halaman Kutipan Teks'}
                  </label>
                  {formInput.sourceType === 'website' ? (
                    <input
                      id="access-input"
                      type="text"
                      value={formInput.accessDate}
                      onChange={(e) =>
                        setFormInput((prev) => ({ ...prev, accessDate: e.target.value }))
                      }
                      placeholder="15 Oktober 2024"
                      className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                    />
                  ) : (
                    <input
                      id="access-input"
                      type="text"
                      value={formInput.pages}
                      onChange={(e) =>
                        setFormInput((prev) => ({ ...prev, pages: e.target.value }))
                      }
                      placeholder="42"
                      className="w-full px-3.5 py-2.5 text-base parchment-inset border rounded-xl text-[#1D2411] focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                    />
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-base font-medium rounded-xl bg-[#2E6B15] text-white border border-[#E7C873]/40 hover:bg-[#235410] transition-colors whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  Simpan ke Daftar Pustaka Saya
                </button>
              </div>
            </form>

            {/* Live Multi-Style Output & Saved List */}
            <div className="lg:col-span-6 space-y-6">
              <div className="parchment-inset border rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="font-display text-xs font-semibold text-[#6F5219]">
                    Pratinjau Hasil Format
                  </span>
                  <div className="flex items-center gap-1 p-1 bg-[#E8DEC3] rounded-lg overflow-x-auto">
                    {(Object.keys(STYLE_LABELS) as CitationStyle[]).map((styleKey) => (
                      <button
                        key={styleKey}
                        type="button"
                        onClick={() => setPreviewStyle(styleKey)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          previewStyle === styleKey
                            ? 'bg-[#153309] text-white shadow-xs'
                            : 'text-[#3F4A2B] hover:text-[#1D2411]'
                        }`}
                      >
                        {STYLE_LABELS[styleKey]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white/80 border border-[#C9A85C]/45 rounded-xl p-4 sm:p-5">
                  <p className="font-mono text-sm text-[#1D2411] leading-relaxed hanging-indent">
                    <RichCitation segments={activeGenerated.segments} />
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div className="text-[#4A5536]">
                    Kutipan di dalam teks:{' '}
                    <span className="font-mono font-semibold text-[#1D2411]">
                      {activeGenerated.inText}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeGenerated.plainText, 'preview')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#C9A85C]/60 bg-white text-[#1D2411] hover:bg-[#EFE2C6] transition-colors whitespace-nowrap"
                  >
                    {copiedKey === 'preview' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2E6B15]" aria-hidden="true" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Salin Entri
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Saved Student Bibliography */}
              <div className="parchment-inset border rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C9A85C]/40">
                  <div>
                    <h4 className="font-display text-lg font-semibold text-[#1D2411]">
                      Daftar Pustaka Saya ({savedEntries.length})
                    </h4>
                    <p className="text-sm text-[#4A5536]">
                      {savedListStyle === 'vancouver' || savedListStyle === 'ieee'
                        ? 'Diurutkan sesuai nomor kemunculan sumber'
                        : 'Otomatis diurutkan secara alfabetis (A–Z)'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Pilih gaya daftar pustaka tersimpan"
                      value={savedListStyle}
                      onChange={(e) => setSavedListStyle(e.target.value as CitationStyle)}
                      className="px-2.5 py-1.5 text-xs font-medium bg-white border border-[#C9A85C]/60 text-[#1D2411] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E6B15]"
                    >
                      {(Object.keys(STYLE_LABELS) as CitationStyle[]).map((styleKey) => (
                        <option key={styleKey} value={styleKey}>
                          {STYLE_LABELS[styleKey]}
                        </option>
                      ))}
                    </select>

                    {savedEntries.length > 0 && (
                      <button
                        type="button"
                        onClick={handleCopyAllSaved}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-white border border-[#C9A85C]/60 rounded-lg text-[#1D2411] hover:bg-[#EFE2C6] whitespace-nowrap"
                      >
                        {copiedKey === 'copy-all' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2E6B15]" aria-hidden="true" />
                            Disalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Salin Semua
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {sortedSavedResults.length === 0 ? (
                  <p className="py-6 text-center text-base text-[#4A5536]">
                    Belum ada sumber tersimpan. Klik &ldquo;Simpan ke Daftar Pustaka Saya&rdquo;
                    untuk menyusun daftar pustakamu.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {sortedSavedResults.map(({ id, result }) => (
                      <div
                        key={id}
                        className="flex items-start justify-between gap-3 p-3.5 bg-white/80 border border-[#C9A85C]/45 rounded-xl"
                      >
                        <p className="font-mono text-xs sm:text-sm text-[#1D2411] leading-relaxed hanging-indent">
                          <RichCitation segments={result.segments} />
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveEntry(id)}
                          aria-label="Hapus sumber dari daftar pustaka"
                          className="p-1.5 text-[#6F5219] hover:text-[#BE123C] rounded-lg transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={onClearEntries}
                        className="text-sm text-[#4A5536] hover:text-[#BE123C] transition-colors"
                      >
                        Kosongkan semua daftar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
