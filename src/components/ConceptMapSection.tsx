import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import {
  FourPointStar,
  GlowingLeafVine,
  GoldGeometricMandala,
  ParchmentCornerOrnament,
} from './BotanicalOrnaments';
import {
  BRANCH_META,
  CONCEPT_EDGES,
  CONCEPT_NODES,
  type ConceptNode,
} from '../data/curriculumData';

interface ConceptMapSectionProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onResetMastered: () => void;
}

export function ConceptMapSection({
  masteredIds,
  onToggleMastered,
  onResetMastered,
}: ConceptMapSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('artikel-ilmiah');
  const [branchFilter, setBranchFilter] = useState<'all' | ConceptNode['branch']>('all');
  const [conceptCharError, setConceptCharError] = useState(false);

  const selectedNode =
    CONCEPT_NODES.find((node) => node.id === selectedId) ?? CONCEPT_NODES[0];
  const selectedIndex = CONCEPT_NODES.findIndex((node) => node.id === selectedNode.id);
  const isMastered = masteredIds.includes(selectedNode.id);
  const branchStyle = BRANCH_META[selectedNode.branch];

  const handleStep = (direction: -1 | 1) => {
    const nextIdx = (selectedIndex + direction + CONCEPT_NODES.length) % CONCEPT_NODES.length;
    setSelectedId(CONCEPT_NODES[nextIdx].id);
  };

  const getNodeById = (id: string) => CONCEPT_NODES.find((n) => n.id === id);

  const isHighlighted = (node: ConceptNode) => {
    if (branchFilter === 'all') return true;
    return node.branch === branchFilter || node.branch === 'pusat';
  };

  return (
    <section id="peta-konsep" className="relative overflow-hidden py-16 md:py-24 border-t border-[#E7C873]/40 bg-[#4C9A2A]">
      <GoldGeometricMandala className="pointer-events-none absolute -left-24 top-8 w-72 h-72 opacity-15" />
      <GlowingLeafVine flip className="pointer-events-none hidden lg:block absolute top-0 right-0 w-44 h-44 opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F3D98B] mb-2">
              <FourPointStar className="w-3.5 h-3.5 shrink-0" color="#F3D98B" />
              <span>01 · Peta Konsep Interaktif</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight [text-wrap:balance]">
              Struktur Pengetahuan Artikel Ilmiah Kelas IX
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#F5F9EE] leading-relaxed">
              Klik simpul pada peta konsep untuk menelusuri keterkaitan antara hakikat karya ilmiah,
              jenis artikel, struktur IMRAD, kaidah EYD V, dan sistem daftar pustaka baku.
            </p>
          </div>

          <div className="flex items-end gap-5 shrink-0">
            <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base text-[#ECF7E6]">
              <span className="tabular-nums font-medium text-[#F3D98B]">
                Kemajuan: {masteredIds.length}/{CONCEPT_NODES.length} topik dipelajari
              </span>
              {masteredIds.length > 0 && (
                <button
                  type="button"
                  onClick={onResetMastered}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-white border border-[#E7C873]/50 bg-[#3B7B1F] rounded-lg hover:bg-[#32681A] transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Ulangi
                </button>
              )}
            </div>

            {!conceptCharError && (
              <img
                src="/assets/aistudio/112165306_p0_master1200-removebg-preview_0acb961d.png"
                alt="Ilustrasi pemandu belajar peta konsep"
                referrerPolicy="no-referrer"
                onError={() => setConceptCharError(true)}
                className="hidden sm:block h-28 md:h-32 w-auto object-contain shrink-0 drop-shadow-[0_6px_14px_rgba(21,51,9,0.28)]"
              />
            )}
          </div>
        </div>

        {/* Filter Cabang */}
        <div
          className="flex items-center gap-1.5 p-1 bg-[#3B7B1F] border border-[#E7C873]/30 rounded-xl overflow-x-auto mb-8 max-w-full w-fit"
          role="tablist"
          aria-label="Filter cabang peta konsep"
        >
          <button
            type="button"
            role="tab"
            aria-selected={branchFilter === 'all'}
            onClick={() => setBranchFilter('all')}
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              branchFilter === 'all'
                ? 'bg-[#F6EEDB] text-[#1D2411] shadow-xs'
                : 'text-[#ECF7E6] hover:text-white'
            }`}
          >
            Semua Cabang
          </button>
          {(['hakikat', 'jenis', 'struktur', 'kaidah', 'pustaka'] as const).map((branchKey) => (
            <button
              key={branchKey}
              type="button"
              role="tab"
              aria-selected={branchFilter === branchKey}
              onClick={() => {
                setBranchFilter(branchKey);
                const firstNode = CONCEPT_NODES.find((n) => n.branch === branchKey);
                if (firstNode) setSelectedId(firstNode.id);
              }}
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                branchFilter === branchKey
                  ? 'bg-[#F6EEDB] text-[#1D2411] shadow-xs'
                  : 'text-[#ECF7E6] hover:text-white'
              }`}
            >
              {BRANCH_META[branchKey].label}
            </button>
          ))}
        </div>

        {/* Two-Zone Sandbox Layout: 62% Diagram Stage + 38% Concept Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Concept Map SVG Canvas */}
          <div className="relative lg:col-span-7 parchment-surface border rounded-2xl p-4 sm:p-6">
            <ParchmentCornerOrnament position="top-left" />
            <ParchmentCornerOrnament position="top-right" />
            <div className="flex items-center justify-between text-xs sm:text-sm text-[#4A5536] mb-3 px-2">
              <span>Klik simpul untuk membaca ringkasan &amp; contoh</span>
              <span className="tabular-nums">Simpul aktif: {selectedIndex + 1}/{CONCEPT_NODES.length}</span>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 900 540"
                className="w-full min-w-[600px] h-auto select-none"
                role="img"
                aria-label="Diagram peta konsep interaktif artikel ilmiah"
              >
                <defs>
                  <pattern id="concept-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path
                      d="M 30 0 L 0 0 0 30"
                      fill="none"
                      stroke="#DFCFA8"
                      strokeWidth="0.6"
                    />
                  </pattern>
                </defs>
                <rect width="900" height="540" fill="url(#concept-grid)" rx="12" />

                {/* Curved Edges */}
                {CONCEPT_EDGES.map((edge) => {
                  const fromNode = getNodeById(edge.from);
                  const toNode = getNodeById(edge.to);
                  if (!fromNode || !toNode) return null;

                  const activeEdge =
                    branchFilter === 'all' || toNode.branch === branchFilter;
                  const isSelectedPath =
                    selectedNode.id === toNode.id || selectedNode.parentId === toNode.id;

                  const midX = (fromNode.x + toNode.x) / 2;
                  const pathD = `M ${fromNode.x} ${fromNode.y} Q ${midX} ${fromNode.y}, ${toNode.x} ${toNode.y}`;

                  return (
                    <path
                      key={`${edge.from}-${edge.to}`}
                      d={pathD}
                      fill="none"
                      stroke={
                        isSelectedPath
                          ? BRANCH_META[toNode.branch].color
                          : activeEdge
                          ? '#94A3B8'
                          : '#CBD5E1'
                      }
                      strokeWidth={isSelectedPath ? 2.5 : 1.75}
                      strokeDasharray={toNode.parentId === 'artikel-ilmiah' ? undefined : '5 4'}
                      opacity={activeEdge ? 1 : 0.35}
                      className="transition-opacity duration-200"
                    />
                  );
                })}

                {/* Nodes */}
                {CONCEPT_NODES.map((node) => {
                  const meta = BRANCH_META[node.branch];
                  const selected = node.id === selectedNode.id;
                  const mastered = masteredIds.includes(node.id);
                  const highlighted = isHighlighted(node);
                  const isCenter = node.branch === 'pusat';
                  const boxWidth = isCenter ? 168 : 148;
                  const boxHeight = isCenter ? 54 : 44;

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x - boxWidth / 2}, ${node.y - boxHeight / 2})`}
                      onClick={() => setSelectedId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={selected}
                      aria-label={`Simpul peta konsep: ${node.title}`}
                      className="cursor-pointer focus:outline-none"
                      opacity={highlighted ? 1 : 0.3}
                    >
                      <rect
                        width={boxWidth}
                        height={boxHeight}
                        rx={isCenter ? 12 : 10}
                        fill={
                          selected
                            ? meta.color
                            : isCenter
                            ? '#153309'
                            : '#FFFFFF'
                        }
                        stroke={
                          selected
                            ? meta.color
                            : mastered
                            ? '#15803D'
                            : meta.borderLight
                        }
                        strokeWidth={selected ? 2.5 : 1.5}
                      />
                      <text
                        x={boxWidth / 2}
                        y={boxHeight / 2 + 1}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={selected || isCenter ? '#FFFFFF' : '#1D2411'}
                        fontSize={isCenter ? 13 : 13}
                        fontWeight={selected || isCenter ? 600 : 600}
                        fontFamily={isCenter ? 'Cinzel, Georgia, serif' : 'Cormorant Garamond, Georgia, serif'}
                      >
                        {node.shortLabel}
                      </text>
                      {mastered && (
                        <g transform={`translate(${boxWidth - 14}, -6)`}>
                          <circle cx="7" cy="7" r="9" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
                          <path
                            d="M 3.5 7 L 6 9.5 L 10.5 4.5"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile/Quick Node Index List */}
            <div className="mt-4 pt-4 border-t border-[#C9A85C]/40 flex flex-wrap gap-2">
              {CONCEPT_NODES.map((node, idx) => {
                const active = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`px-2.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      active
                        ? 'bg-[#153309] text-white border border-[#E7C873]/60'
                        : 'parchment-inset border text-[#1D2411] hover:border-[#8B6721]'
                    }`}
                  >
                    {idx + 1}. {node.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Concept Inspector Deck */}
          <div className="relative lg:col-span-5 parchment-surface border rounded-2xl p-6 sm:p-8 text-[#1D2411]">
            <ParchmentCornerOrnament position="top-left" />
            <ParchmentCornerOrnament position="bottom-right" />

            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#C9A85C]/40">
              <div className="text-xs sm:text-sm font-medium text-[#4A5536]">
                <span style={{ color: branchStyle.color }} className="font-semibold">
                  {branchStyle.label}
                </span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="tabular-nums">
                  Topik {selectedIndex + 1} dari {CONCEPT_NODES.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Topik sebelumnya"
                  className="p-2 rounded-lg border border-[#C9A85C]/50 parchment-inset text-[#1D2411] hover:bg-[#EFE2C6] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Topik berikutnya"
                  className="p-2 rounded-lg border border-[#C9A85C]/50 parchment-inset text-[#1D2411] hover:bg-[#EFE2C6] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1D2411]">
                {selectedNode.title}
              </h3>
              <p className="mt-3 text-base sm:text-lg text-[#2D361C] leading-relaxed">
                {selectedNode.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-display text-xs font-semibold text-[#6F5219] mb-3 tracking-wide">
                  Poin Kunci Materi
                </h4>
                <ul className="space-y-2.5">
                  {selectedNode.keyPoints.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-base text-[#2D361C] leading-relaxed"
                    >
                      <span className="tabular-nums font-mono text-xs font-semibold text-[#2E6B15] mt-1.5 shrink-0">
                        0{index + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 p-4 parchment-inset border rounded-xl">
                <p className="font-display text-xs font-semibold text-[#6F5219] mb-1.5">
                  Penerapan Kelas IX
                </p>
                <p className="text-base text-[#1D2411] leading-relaxed">
                  {selectedNode.grade9Example}
                </p>
              </div>

              <p className="mt-4 text-sm text-[#4A5536] leading-relaxed italic">
                Catatan belajar: {selectedNode.tip}
              </p>

              <div className="mt-6 pt-5 border-t border-[#C9A85C]/40 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onToggleMastered(selectedNode.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-base font-medium rounded-xl transition-colors whitespace-nowrap ${
                    isMastered
                      ? 'bg-[#15803D] text-white hover:bg-[#166534]'
                      : 'bg-[#2E6B15] text-white border border-[#E7C873]/40 hover:bg-[#235410]'
                  }`}
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  {isMastered ? 'Sudah Dipelajari' : 'Tandai Sudah Dipelajari'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
