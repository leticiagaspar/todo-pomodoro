import { useState, useEffect } from "react";

type TimerMode = "foco" | "curta" | "longa";

export default function PomodoroTimer() {
  const [mode, setMode] = useState<TimerMode>("foco");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const labels: Record<TimerMode, string> = {
    foco: "Foco",
    curta: "Pausa Curta",
    longa: "Pausa Longa",
  };

  const changeMode = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);

    if (newMode === "foco") setTimeLeft(25 * 60);
    else if (newMode === "curta") setTimeLeft(5 * 60);
    else setTimeLeft(15 * 60);
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");

    const sec = (seconds % 60).toString().padStart(2, "0");

    return `${min}:${sec}`;
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0) {
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  return (
    <section
      aria-labelledby="pomodoro-title"
      className="w-full max-w-xl bg-[var(--color-surface)] rounded-3xl overflow-hidden mb-10 border border-[var(--color-muted)]"
    >
      <h2 id="pomodoro-title" className="sr-only">
        Temporizador Pomodoro
      </h2>

      <div className="flex p-2 gap-1 bg-[var(--color-muted)]">
        {(["foco", "curta", "longa"] as TimerMode[]).map((m) => (
          <button
            key={m}
            aria-pressed={mode === m}
            onClick={() => changeMode(m)}
            className={`flex-1 py-3 text-xs font-bold uppercase rounded-2xl transition-all cursor-pointer ${
              mode === m ? "bg-[var(--color-primary)] text-white" : "text-white"
            }`}
          >
            {labels[m]}
          </button>
        ))}
      </div>

      <div className="p-16 flex flex-col items-center">
        <output
          aria-live="polite"
          className="text-[120px] font-thin leading-none text-white mb-12 select-none"
        >
          {formatTime(timeLeft)}
        </output>

        <div className="flex gap-6 w-full max-w-sm">
          <button
            aria-pressed={isRunning}
            onClick={() => setIsRunning(!isRunning)}
            className={`flex-[2] py-4 rounded-xl font-black text-sm transition-all cursor-pointer ${
              isRunning
                ? "border-2 border-[var(--color-primary)] text-[var(--color-primary)]"
                : "bg-[var(--color-primary)] text-white"
            }`}
          >
            {isRunning ? "PAUSAR" : "INICIAR"}
          </button>

          <button
            aria-label="Reiniciar temporizador"
            onClick={() => changeMode(mode)}
            className="flex-1 py-4 bg-[var(--color-muted)] text-white rounded-xl font-bold text-xs cursor-pointer"
          >
            REINICIAR
          </button>
        </div>
      </div>
    </section>
  );
}
