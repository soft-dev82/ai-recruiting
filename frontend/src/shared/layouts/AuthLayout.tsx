import React from "react";
import { Outlet } from "react-router-dom";
import { BarChart3, FileSearch, Sparkles, Trophy } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: FileSearch,
    title: "Smart resume parsing",
    text: "Upload resumes in bulk and get structured candidate profiles.",
  },
  {
    icon: Trophy,
    title: "AI-powered ranking",
    text: "Score every applicant against the job's requirements.",
  },
  {
    icon: BarChart3,
    title: "Hiring analytics",
    text: "Track your pipeline and share reports with your team.",
  },
];

export const AuthLayout: React.FC = () => {
  return (
    <div className="grid min-h-screen bg-[hsl(var(--background))] lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-brand-gradient text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" aria-hidden="true" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="text-lg font-bold tracking-tight">ARAS</span>
        </div>

        <div className="relative max-w-md space-y-10">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold leading-[1.1] tracking-tight xl:text-5xl">
              Hire the right people, faster.
            </h2>
            <p className="text-base leading-relaxed text-white/80">
              ARAS screens resumes, ranks candidates and surfaces AI insights, so your
              team can spend its time on the conversations that matter.
            </p>
          </div>

          <ul className="space-y-4">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-white/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-white/60">
          &copy; {new Date().getFullYear()} ARAS &middot; AI Recruitment System
        </p>
      </aside>

      {/* Form panel */}
      <main className="relative flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)] lg:hidden" aria-hidden="true" />
        <div className="relative w-full max-w-[26rem]">
          <div className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-md shadow-[hsl(var(--primary)/0.3)]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold tracking-tight">ARAS</span>
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
};
