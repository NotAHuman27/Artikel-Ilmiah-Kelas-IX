import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import {
  FourPointStar,
  GlowingLeafVine,
  ParchmentCornerOrnament,
} from './BotanicalOrnaments';
import { QUIZ_QUESTIONS } from '../data/curriculumData';

interface QuizSectionProps {
  bestScore: number | null;
  onSaveScore: (score: number) => void;
}

export function QuizSection({ bestScore, onSaveScore }: QuizSectionProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [quizHeaderCharError, setQuizHeaderCharError] = useState(false);
  const [quizResultCharError, setQuizResultCharError] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (questionId: number, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onSaveScore(correctCount);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section
      id="latihan"
      className="relative overflow-hidden py-16 md:py-24 border-t border-[#E7C873]/40 bg-[#4C9A2A]"
    >
      <GlowingLeafVine flip className="pointer-events-none hidden lg:block absolute bottom-0 right-0 w-44 h-44 opacity-60" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F3D98B] mb-2">
              <FourPointStar className="w-3.5 h-3.5 shrink-0" color="#F3D98B" />
              <span>05 · Evaluasi Mandiri Kelas IX</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight [text-wrap:balance]">
              Uji Pemahaman Artikel Ilmiah &amp; Daftar Pustaka
            </h2>
            <p className="mt-2 text-base sm:text-lg text-[#F5F9EE]">
              Jawab seluruh 8 soal berikut untuk menguji penguasaanmu terhadap ciri ilmiah, EYD V,
              serta gaya APA 7, MLA 9, Chicago, dan Vancouver.
            </p>
          </div>

          <div className="flex items-end gap-4 shrink-0">
            <div className="text-sm sm:text-base text-[#ECF7E6] tabular-nums">
              {bestScore !== null && (
                <span className="font-display font-medium text-[#F3D98B]">
                  Skor terbaik: {bestScore}/{QUIZ_QUESTIONS.length}
                </span>
              )}
            </div>
            {!quizHeaderCharError && (
              <img
                src="/assets/aistudio/1000165008_2c20ecec510c1122afef3916795e1ee8-5_2_2025__11.57.21_0c1fc9b8.png"
                alt="Stiker karakter berpikir untuk latihan evaluasi"
                referrerPolicy="no-referrer"
                onError={() => setQuizHeaderCharError(true)}
                className="hidden sm:block w-20 h-20 md:w-24 md:h-24 object-contain shrink-0 drop-shadow-[0_6px_12px_rgba(21,51,9,0.28)]"
              />
            )}
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {QUIZ_QUESTIONS.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;

            return (
              <article
                key={q.id}
                className="relative parchment-surface border rounded-2xl p-6 text-[#1D2411]"
              >
                <ParchmentCornerOrnament position="top-right" />
                <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-[#6F5219] mb-3 pr-8">
                  <span className="font-display font-semibold text-[#2E6B15]">{q.category}</span>
                  <span className="tabular-nums font-mono">
                    Soal {qIdx + 1}/{QUIZ_QUESTIONS.length}
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-semibold text-[#1D2411] leading-snug mb-4">
                  {q.question}
                </h3>

                <div className="space-y-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const isRightAnswer = optIdx === q.correctIndex;

                    let optionStyle =
                      'parchment-inset border text-[#1D2411] hover:border-[#8B6721]';
                    if (selected && !submitted) {
                      optionStyle = 'bg-[#E3EFD5] border-[#2E6B15] text-[#1D2411]';
                    } else if (submitted && isRightAnswer) {
                      optionStyle = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]';
                    } else if (submitted && selected && !isRightAnswer) {
                      optionStyle = 'bg-[#FFF1F2] border-[#BE123C] text-[#9F1239]';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`w-full text-left px-4 py-3 min-h-[44px] text-base rounded-xl border transition-colors flex items-start gap-3 ${optionStyle}`}
                      >
                        <span className="font-mono text-xs font-semibold mt-1 shrink-0">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-4 pt-4 border-t border-[#C9A85C]/40 flex items-start gap-2.5 text-base">
                    {isCorrect ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[#2E6B15] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-4 h-4 text-[#BE123C] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <p className="text-[#2D361C] leading-relaxed">
                      <span className="font-semibold text-[#1D2411]">
                        {isCorrect ? 'Benar. ' : 'Belum tepat. '}
                      </span>
                      {q.explanation}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Action & Result Bar */}
        <div className="mt-8 p-6 parchment-surface border rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-[#1D2411]">
          {!submitted ? (
            <>
              <p className="text-base text-[#4A5536] tabular-nums">
                Terjawab: <span className="font-semibold text-[#1D2411]">{answeredCount}</span> dari{' '}
                {QUIZ_QUESTIONS.length} soal
              </p>
              <button
                type="button"
                disabled={answeredCount < QUIZ_QUESTIONS.length}
                onClick={handleSubmit}
                className="px-6 py-2.5 text-base font-medium rounded-xl bg-[#2E6B15] text-white border border-[#E7C873]/40 hover:bg-[#235410] disabled:bg-slate-400 disabled:border-transparent disabled:text-slate-100 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
              >
                Periksa Jawaban
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-4">
                {!quizResultCharError && (
                  <img
                    src="/assets/aistudio/sticker_2_2bd001f4.png"
                    alt="Stiker apresiasi hasil evaluasi latihan"
                    referrerPolicy="no-referrer"
                    onError={() => setQuizResultCharError(true)}
                    className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0"
                  />
                )}
                <div>
                  <p className="font-display text-xl font-semibold text-[#1D2411] tabular-nums">
                    Nilai Kamu: {Math.round((correctCount / QUIZ_QUESTIONS.length) * 100)} (Benar{' '}
                    {correctCount} dari {QUIZ_QUESTIONS.length})
                  </p>
                  <p className="text-sm sm:text-base text-[#4A5536] mt-0.5">
                    {correctCount >= 7
                      ? 'Pemahamanmu terhadap kaidah artikel ilmiah dan daftar pustaka sudah sangat baik.'
                      : 'Tinjau kembali pembahasan di atas serta bagian kaidah dan daftar pustaka untuk memperdalam materi.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-base font-medium rounded-xl parchment-inset border border-[#C9A85C]/60 text-[#1D2411] hover:bg-[#EFE2C6] transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Ulangi Latihan
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
