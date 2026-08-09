import { useEffect, useMemo, useState } from "react";
import {
  Wifi,
  Bell,
  Menu,
  ChevronRight,
  ChevronLeft,
  Check,
  BatteryFull,
  Power,
  CircleUserRound,
  Send,
  Clock3,
  FileText,
} from "lucide-react";
import { CATEGORIES, EXAMS, type ExamDef } from "./exams";

type Stage = "home" | "start" | "exam" | "summary" | "submitted" | "failed";

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

/** Śmieszna grafika: zapłakana kartka egzaminacyjna z oceną 2,0 i złamanym ołówkiem */
function FailedGraphic() {
  return (
    <svg viewBox="0 0 320 220" className="mx-auto h-48 w-auto">
      <g transform="rotate(-6 160 110)">
        <rect x="90" y="25" width="140" height="170" rx="6" fill="#ffffff" stroke="#c9c9c9" strokeWidth="2" />
        <rect x="105" y="45" width="90" height="6" rx="3" fill="#e3e3e3" />
        <rect x="105" y="60" width="110" height="6" rx="3" fill="#e3e3e3" />
        <rect x="105" y="75" width="80" height="6" rx="3" fill="#e3e3e3" />
        <circle cx="160" cy="125" r="28" fill="#ffe9a8" stroke="#d8b73f" strokeWidth="2" />
        <circle cx="150" cy="118" r="3.5" fill="#5b4a1f" />
        <circle cx="170" cy="118" r="3.5" fill="#5b4a1f" />
        <path d="M148 138 Q160 128 172 138" fill="none" stroke="#5b4a1f" strokeWidth="3" strokeLinecap="round" />
        <path d="M145 124 q-4 8 0 12 q4 -4 0 -12" fill="#6db3f2" />
        <text x="195" y="105" fontSize="30" fontWeight="bold" fill="#c0392b" transform="rotate(12 195 105)">2,0</text>
      </g>
      <g transform="rotate(24 60 180)">
        <rect x="30" y="172" width="45" height="10" rx="2" fill="#f0a832" />
        <polygon points="30,172 20,177 30,182" fill="#f5d7a1" />
        <polygon points="24,175 20,177 24,179" fill="#4a4a4a" />
      </g>
      <g transform="rotate(-18 100 185)">
        <rect x="82" y="180" width="38" height="10" rx="2" fill="#f0a832" />
        <rect x="112" y="180" width="10" height="10" rx="2" fill="#e88a8a" />
      </g>
      <path d="M76 168 l-6 -8 M80 172 l-9 -3 M74 176 l-8 4" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" />
      <g transform="translate(255 120) rotate(180)">
        <path d="M10 0 h14 a6 6 0 0 1 6 6 v20 a10 10 0 0 1 -10 10 h-8 l-8 14 a4 4 0 0 1 -7 -3 l2 -13 h-1 a8 8 0 0 1 -8 -8 v-4 l8 -18 a6 6 0 0 1 6 -4 z" fill="#f2c98a" stroke="#b98a4a" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** Sekcja rzymska z etykiety, np. "I.A" -> "I" */
function sectionOf(label: string) {
  return label.includes(".") ? label.split(".")[0] : "";
}
/** Litera pytania, np. "I.A" -> "A." */
function letterOf(label: string) {
  return label.includes(".") ? label.split(".")[1] + "." : label + ".";
}

export default function App() {
  const [stage, setStage] = useState<Stage>("home");
  const [exam, setExam] = useState<ExamDef | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);

  const boxCount = exam ? (exam.format === "single" ? 1 : exam.questions.length) : 0;

  const openExam = (e: ExamDef) => {
    setExam(e);
    setAnswers(Array(e.format === "single" ? 1 : e.questions.length).fill(""));
    setTimeLeft(e.durationMin * 60);
    setStage("start");
  };

  useEffect(() => {
    if (stage === "exam" || stage === "summary") {
      const id = window.setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            window.clearInterval(id);
            setStage("failed");
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => window.clearInterval(id);
    }
  }, [stage]);

  const answeredCount = useMemo(() => answers.filter((a) => a.trim().length > 0).length, [answers]);
  const unanswered = boxCount - answeredCount;
  const progress =
    stage === "summary" || stage === "submitted" || !boxCount
      ? 100
      : Math.round((answeredCount / boxCount) * 100);

  const setAnswer = (i: number, v: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[i] = v;
      return next;
    });
  };

  const resetToHome = () => {
    setExam(null);
    setAnswers([]);
    setStage("home");
  };

  return (
    <div className="min-h-screen bg-[#d7d7d7] font-sans text-[#262626]">
      {/* ======= TOP BAR ======= */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#b9b9b9] bg-[#efefef] px-4 py-2 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f3a5f] text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M3 20h18v1.5H3zM4 18.5h16V19H4zM5 11h2v6H5zm4 0h2v6H9zm4 0h2v6h-2zm4 0h2v6h-2zM12 3l8 6H4z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-[13px] font-bold tracking-wide text-[#1f3a5f]">KOZMIŃSKI</div>
              <div className="text-[10px] tracking-widest text-[#1f3a5f]">UNIVERSITY</div>
            </div>
          </div>
          {(stage === "exam" || stage === "summary") && (
            <span className="ml-4 hidden text-sm text-[#555] sm:inline">
              <span className="font-semibold">ID kandydata:</span> 100001
            </span>
          )}
        </div>
        <div className="flex items-center gap-4 text-[#444]">
          {stage === "home" || stage === "start" ? (
            <>
              <button className="rounded border border-[#8a8a8a] bg-white px-3 py-1.5 text-sm hover:bg-[#f2f2f2]">
                Opuść Przeglądarkę
              </button>
              <Bell className="h-5 w-5" />
              <CircleUserRound className="h-6 w-6" />
            </>
          ) : (
            <>
              <Wifi className="h-5 w-5" />
              <Bell className="h-5 w-5" />
              <Menu className="h-6 w-6" />
            </>
          )}
        </div>
      </header>

      {/* ======= HOME: lista egzaminów wg kategorii ======= */}
      {stage === "home" && (
        <main className="mx-auto max-w-5xl px-4 pb-24">
          <div className="mt-4 rounded-sm bg-[#1f3a5f] px-6 py-5 text-white shadow">
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded bg-white px-2 py-0.5 text-xs font-bold tracking-wider text-[#1f3a5f]">
                TEST DEMO
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-wide">Wszystkie egzaminy</h1>
          </div>

          {CATEGORIES.map((cat) => {
            const catExams = EXAMS.filter((e) => e.categoryId === cat.id);
            return (
              <section key={cat.id} className="mt-6">
                <div className="mb-1 flex items-baseline justify-between">
                  <h2 className="text-lg font-bold text-[#1f3a5f]">{cat.name}</h2>
                  <span className="text-xs text-[#666]">{cat.description}</span>
                </div>
                <div className="rounded-sm border border-[#c9c9c9] bg-[#efefef] shadow-sm">
                  {catExams.length === 0 && (
                    <div className="px-4 py-4 text-sm text-[#777]">Brak egzaminów w tej kategorii.</div>
                  )}
                  {catExams.map((e) => (
                    <button
                      key={e.id}
                      onClick={() => openExam(e)}
                      className="flex w-full items-center justify-between gap-4 border-b border-[#d4d4d4] px-4 py-4 text-left last:border-0 hover:bg-[#e7ecf3]"
                    >
                      <div>
                        <div className="text-[15px] font-semibold">{e.title}</div>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#555]">
                          <span className="inline-flex items-center gap-1">
                            <Clock3 className="h-3.5 w-3.5" /> {e.durationMin} min
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <FileText className="h-3.5 w-3.5" /> {e.questions.length} pytań
                          </span>
                          <span className="rounded bg-[#f5e6c4] px-2 py-0.5 font-semibold tracking-wider text-[#7a5b13]">
                            OCZEKIWANY
                          </span>
                        </div>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#1f3a5f] text-white">
                        <ChevronRight className="h-5 w-5" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </main>
      )}

      {/* ======= START ======= */}
      {stage === "start" && exam && (
        <main className="mx-auto max-w-5xl px-4 pb-24">
          <div className="mt-4 rounded-sm bg-[#1f3a5f] px-6 py-5 text-white shadow">
            <button
              onClick={resetToHome}
              className="mb-3 flex items-center gap-2 text-sm text-white/90 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" /> Powrót do wszystkich egzaminów
            </button>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded bg-white px-2 py-0.5 text-xs font-bold tracking-wider text-[#1f3a5f]">
                TEST DEMO
              </span>
              <span className="rounded bg-[#f5e6c4] px-2 py-0.5 text-xs font-semibold tracking-wider text-[#7a5b13]">
                OCZEKIWANY
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-wide">{exam.title}</h1>
            <p className="mt-1 text-sm text-white/80">
              {CATEGORIES.find((c) => c.id === exam.categoryId)?.name} • {exam.durationMin} minut
            </p>
          </div>

          <div className="mt-6 rounded-sm border border-[#c9c9c9] bg-[#efefef] px-6 py-8 shadow-sm">
            <div className="mb-8 flex items-center gap-2 text-[#2f2f2f]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#5b8f5b]">
                <Check className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="text-[15px]">
                Używasz Przeglądarki Bezpiecznego Egzaminowania z poprawną konfiguracją
              </span>
            </div>
            <div className="flex flex-col items-start gap-3">
              <button
                onClick={() => {
                  setTimeLeft(exam.durationMin * 60);
                  setStage("exam");
                }}
                className="flex items-center gap-2 rounded-sm bg-[#1f3a5f] px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-[#274a77]"
              >
                Rozpocznij test <ChevronRight className="h-4 w-4" />
              </button>
              <button className="rounded-sm border border-[#8a8a8a] bg-white px-5 py-2.5 text-sm text-[#333] hover:bg-[#f2f2f2]">
                Opuść Przeglądarkę
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ======= EXAM ======= */}
      {stage === "exam" && exam && (
        <main
          className={
            exam.categoryId === "spadkowe"
              ? "flex w-full items-start gap-3 px-3 pb-40 pt-4"
              : "mx-auto max-w-5xl px-4 pb-40 pt-4"
          }
        >
          {exam.categoryId === "spadkowe" && (
            <div className="sticky top-16 w-1/2 self-start">
              <div className="rounded-sm border border-[#c9c9c9] bg-white shadow-sm">
                <div className="border-b border-[#c9c9c9] bg-[#efefef] px-4 py-2 text-sm font-bold text-[#333]">
                  Kodeks cywilny (tekst jednolity)
                </div>
                <iframe
                  src="pdfjs/web/viewer.html?file=../../kodeks-cywilny.pdf#zoom=page-width"
                  title="Kodeks cywilny"
                  className="h-[calc(100vh-230px)] w-full rounded-b-sm"
                />
              </div>
            </div>
          )}
          <div
            className={`rounded-sm border border-[#c9c9c9] bg-white px-6 py-6 shadow-sm ${
              exam.categoryId === "spadkowe" ? "w-1/2" : ""
            }`}
          >
            <p className="mb-4 text-[15px] leading-relaxed">{exam.kazus}</p>
            <p className="mb-6 text-[15px] leading-relaxed">{exam.instruction}</p>

            {exam.format === "single" ? (
              <>
                <ol className="mb-8 list-decimal space-y-2 pl-8 text-[15px] leading-relaxed">
                  {exam.questions.map((q, i) => (
                    <li key={i}>{q.text}</li>
                  ))}
                </ol>
                <div className="border-t border-[#d4d4d4] pt-5">
                  <div className="mb-1 flex items-baseline gap-3">
                    <span className="text-sm text-[#555]">1</span>
                    <span className="text-[15px] font-bold">Wprowadź odpowiedź</span>
                  </div>
                  <div className="mb-2 text-xs text-[#666]">
                    Napisz swoją odpowiedź w polu poniżej. Zmiany są zapisywane automatycznie.
                  </div>
                  <textarea
                    value={answers[0] ?? ""}
                    onChange={(e) => setAnswer(0, e.target.value)}
                    rows={12}
                    className="w-full resize-y rounded-sm border border-[#9a9a9a] bg-white p-3 text-[15px] outline-none focus:border-[#1f3a5f] focus:ring-1 focus:ring-[#1f3a5f]"
                  />
                </div>
              </>
            ) : (
              <div className="space-y-6">
                {exam.questions.map((q, i) => {
                  const sec = sectionOf(q.label);
                  const prevSec = i > 0 ? sectionOf(exam.questions[i - 1].label) : "";
                  return (
                    <div key={q.label}>
                      {sec && sec !== prevSec && <div className="mb-2 mt-4 font-bold">{sec}.</div>}
                      <div className="mb-1 flex gap-2">
                        <span className="font-semibold">{letterOf(q.label)}</span>
                        <span className="text-[15px]">{q.text}</span>
                      </div>
                      <div className="mb-2 text-xs font-semibold text-[#333]">
                        Napisz swoją odpowiedź w polu poniżej. Zmiany są zapisywane automatycznie.
                      </div>
                      <textarea
                        value={answers[i] ?? ""}
                        onChange={(e) => setAnswer(i, e.target.value)}
                        rows={4}
                        className="w-full resize-y rounded-sm border border-[#9a9a9a] bg-white p-3 text-[15px] outline-none focus:border-[#1f3a5f] focus:ring-1 focus:ring-[#1f3a5f]"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      )}

      {/* ======= SUMMARY ======= */}
      {stage === "summary" && exam && (
        <main className="mx-auto max-w-5xl px-4 pb-40 pt-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold">Wszystko gotowe?</h2>
              <p className="mt-1 text-sm text-[#555]">
                {unanswered > 0
                  ? `Nie podjęto ${unanswered} ${unanswered === 1 ? "pytania" : "pytań"}.`
                  : "Odpowiedziałeś na wszystkie pytania."}
              </p>
            </div>
            <button
              onClick={() => setStage("submitted")}
              className="flex items-center gap-2 rounded-sm bg-[#1f3a5f] px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-[#274a77]"
            >
              <Send className="h-4 w-4" /> Prześlij teraz
            </button>
          </div>

          <div className="mt-6 flex gap-6 border-b border-[#b9b9b9] text-sm">
            <button className="border-b-2 border-[#1f3a5f] pb-2 font-semibold text-[#1f3a5f]">
              Wszystkie pytania ({boxCount})
            </button>
            <button className="pb-2 text-[#555]">Nie podjęto ({unanswered})</button>
          </div>

          <div className="mt-4 rounded-sm border border-[#c9c9c9] bg-[#efefef] shadow-sm">
            <div className="border-b border-[#c9c9c9] px-4 py-3 text-sm font-bold">Sekcja 1</div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#c9c9c9] text-left">
                  <th className="px-4 py-2 font-semibold">Pytanie</th>
                  <th className="px-4 py-2 font-semibold">Typ pytania</th>
                  <th className="px-4 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {answers.map((a, i) => (
                  <tr key={i} className="border-b border-[#d4d4d4] last:border-0">
                    <td className="px-4 py-2">{i + 1}</td>
                    <td className="px-4 py-2">Obszar tekstowy</td>
                    <td className="px-4 py-2">
                      {a.trim() ? (
                        <span className="inline-flex items-center gap-1 text-[#2e6b2e]">
                          <Check className="h-4 w-4" /> Odpowiedziano
                        </span>
                      ) : (
                        <span className="text-[#8a4b00]">Nie podjęto</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            onClick={() => setStage("exam")}
            className="mt-6 flex items-center gap-2 rounded-sm border border-[#8a8a8a] bg-white px-4 py-2 text-sm hover:bg-[#f2f2f2]"
          >
            <ChevronLeft className="h-4 w-4" /> Wróć do pytań
          </button>
        </main>
      )}

      {/* ======= SUBMITTED ======= */}
      {stage === "submitted" && exam && (
        <main className="mx-auto max-w-5xl px-4 pb-24 pt-16">
          <div className="rounded-sm border border-[#c9c9c9] bg-[#efefef] px-6 py-10 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#5b8f5b]">
              <Check className="h-7 w-7 text-white" />
            </div>
            <h2 className="text-xl font-bold">Test przesłany</h2>
            <p className="mt-2 text-sm text-[#555]">
              Twoje odpowiedzi zostały zapisane. Odpowiedziano na {answeredCount} z {boxCount}{" "}
              {boxCount === 1 ? "pytania" : "pytań"}.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setAnswers(Array(boxCount).fill(""));
                  setTimeLeft(exam.durationMin * 60);
                  setStage("start");
                }}
                className="rounded-sm bg-[#1f3a5f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#274a77]"
              >
                Rozpocznij ponownie
              </button>
              <button
                onClick={resetToHome}
                className="rounded-sm border border-[#8a8a8a] bg-white px-5 py-2.5 text-sm hover:bg-[#f2f2f2]"
              >
                Wszystkie egzaminy
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ======= FAILED (koniec czasu) ======= */}
      {stage === "failed" && (
        <main className="mx-auto max-w-5xl px-4 pb-24 pt-10">
          <div className="rounded-sm border border-[#c9c9c9] bg-[#efefef] px-6 py-10 text-center shadow-sm">
            <FailedGraphic />
            <h2 className="mt-4 text-2xl font-bold text-[#c0392b]">Czas minął!</h2>
            <p className="mt-3 text-[15px] text-[#444]">Egzamin się nie udał… ale spokojnie —</p>
            <p className="mt-1 text-lg font-semibold text-[#1f3a5f]">kolejny termin już w lipcu 2027!</p>
            <p className="mt-3 text-sm text-[#777]">
              Do tego czasu polecamy serdeczną zażyłość z kodeksami.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  if (exam) {
                    setAnswers(Array(boxCount).fill(""));
                    setTimeLeft(exam.durationMin * 60);
                    setStage("start");
                  }
                }}
                className="rounded-sm bg-[#1f3a5f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#274a77]"
              >
                Spróbuj ponownie (treningowo)
              </button>
              <button
                onClick={resetToHome}
                className="rounded-sm border border-[#8a8a8a] bg-white px-5 py-2.5 text-sm hover:bg-[#f2f2f2]"
              >
                Wszystkie egzaminy
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ======= BOTTOM BAR ======= */}
      {(stage === "exam" || stage === "summary") && (
        <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#b9b9b9] bg-[#efefef]">
          <div className="mx-auto flex max-w-full items-center justify-between gap-4 px-4 py-2">
            <div className="flex-1">
              <div className="h-4 w-full overflow-hidden rounded-sm bg-[#1f3a5f]/20">
                <div
                  className="h-full bg-[#1f3a5f] transition-all duration-500"
                  style={{ width: `${Math.max(progress, 8)}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-4 text-[#333]">
              <span className={`font-mono text-lg font-semibold ${timeLeft < 300 ? "text-red-700" : ""}`}>
                {formatTime(timeLeft)}
              </span>
              <BatteryFull className="h-6 w-6 text-[#3d7a3d]" />
              <Power className="h-6 w-6" />
              {stage === "exam" ? (
                <button
                  onClick={() => setStage("summary")}
                  className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#1f3a5f] text-white shadow hover:bg-[#274a77]"
                  aria-label="Dalej"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              ) : (
                <button
                  onClick={() => setStage("exam")}
                  className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#1f3a5f] text-white shadow hover:bg-[#274a77]"
                  aria-label="Wstecz"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}
            </div>
          </div>
          <div className="bg-[#1f3a5f] py-0.5 text-center text-[11px] text-white/80">
            {answeredCount}/{boxCount}
          </div>
        </footer>
      )}
    </div>
  );
}
