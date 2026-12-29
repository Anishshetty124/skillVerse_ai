import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

const statusMessages = [
  'Checking your session...',
  'Waking up the server...',
  'Loading your workspace...',
  'Almost ready...',
];

const SessionLoader = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [showHelper, setShowHelper] = useState(false);

  useEffect(() => {
    const messageTimer = window.setInterval(() => {
      setMessageIndex((index) => (index + 1) % statusMessages.length);
    }, 3000);
    const helperTimer = window.setTimeout(() => setShowHelper(true), 5000);

    return () => {
      window.clearInterval(messageTimer);
      window.clearTimeout(helperTimer);
    };
  }, []);

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-6 text-slate-900 dark:bg-[#0f172a] dark:text-white"
      role="status"
      aria-live="polite"
      aria-label={statusMessages[messageIndex]}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-100/70 via-transparent to-transparent dark:from-indigo-500/10" />

      <section className="relative flex w-full max-w-sm flex-col items-center text-center">
        <div className="relative mb-9 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-indigo-300/70 dark:border-indigo-400/30" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-indigo-500 border-r-cyan-400 motion-reduce:animate-none" />
          <div className="absolute inset-3 animate-pulse rounded-2xl bg-indigo-500/20 blur-xl motion-reduce:animate-none" />
          <div className="relative flex h-16 w-16 animate-pulse items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/30 motion-reduce:animate-none">
            <Terminal size={30} strokeWidth={2.2} className="text-white" aria-hidden="true" />
          </div>
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-600 dark:text-indigo-300">
          SkillVerse AI
        </p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Your workspace is getting ready
        </h1>
        <p className="mt-3 min-h-6 text-sm text-slate-600 dark:text-slate-300">
          {statusMessages[messageIndex]}
        </p>

        <div
          className="mt-8 h-1.5 w-56 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
          aria-hidden="true"
        >
          <div className="h-full w-2/5 animate-session-shimmer rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 motion-reduce:animate-none" />
        </div>

        <p
          className={`mt-7 text-xs leading-relaxed text-slate-500 transition-opacity duration-700 dark:text-slate-400 ${
            showHelper ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Free-tier backend takes a few seconds to wake up on first load — thanks for your patience!
        </p>
      </section>
    </main>
  );
};

export default SessionLoader;
