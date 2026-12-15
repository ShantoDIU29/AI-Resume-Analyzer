import { useState } from "react";
import {
  BarChart3,
  Bell,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  FileText,
  LayoutDashboard,
  Lightbulb,
  Sparkles,
  Target,
  UploadCloud,
} from "lucide-react";
import Navbar from "./components/Navbar";
import ResumeResult from "./components/ResumeResult";
import ResumeUpload from "./components/ResumeUpload";

const sidebarItems = [
  { label: "Overview", href: "#overview", icon: LayoutDashboard },
  { label: "Skills", href: "#skills", icon: Target },
  { label: "Analysis", href: "#analysis", icon: Briefcase },
  { label: "Analytics", href: "#analytics", icon: BarChart3 },
  { label: "Resume upload", href: "#upload", icon: FileText },
];

function NotificationPanel({ result }) {
  const analysis = result?.analysis;
  const improvements = Array.isArray(analysis?.improvements)
    ? analysis.improvements
    : Array.isArray(analysis?.suggestions)
      ? analysis.suggestions
      : [];
  const notifications = analysis
    ? [
        {
          title: "Resume analysis complete",
          description: `${result.fileName || "Your resume"} is ready to review.`,
          icon: CheckCircle2,
          color: "bg-emerald-100 text-emerald-700",
          time: "Just now",
        },
        ...improvements.slice(0, 3).map((message) => ({
          title: "Recommended improvement",
          description: message,
          icon: Lightbulb,
          color: "bg-orange-100 text-orange-700",
          time: "From your review",
        })),
      ]
    : [
        {
          title: "Welcome to ResumeAI",
          description: "Upload a PDF resume to get your personalized analysis.",
          icon: Sparkles,
          color: "bg-indigo-100 text-indigo-700",
          time: "Get started",
        },
        {
          title: "What you’ll see here",
          description: "Your strengths, skill gaps, and actionable suggestions.",
          icon: FileText,
          color: "bg-sky-100 text-sky-700",
          time: "Dashboard guide",
        },
      ];

  return (
    <aside
      id="notifications"
      className="hidden 2xl:block"
      aria-label="Notifications"
    >
      <div className="sticky top-20 space-y-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Notifications</h2>
              <p className="mt-1 text-xs text-slate-500">Resume updates</p>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600">
              <Bell size={16} />
            </span>
          </div>

          <ul className="space-y-4">
            {notifications.map((notification, index) => {
              const Icon = notification.icon;

              return (
                <li key={`${notification.title}-${index}`} className="flex gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${notification.color}`}
                  >
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-slate-800">
                      {notification.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {notification.description}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {notification.time}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {analysis && improvements.length > 3 && (
            <a
              href="#analysis"
              className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
            >
              View all recommendations
              <ChevronRight size={14} />
            </a>
          )}
        </section>

        <section className="rounded-2xl bg-indigo-950 p-5 text-white shadow-sm">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
            <Sparkles size={19} />
          </div>
          <h2 className="text-sm font-semibold">Make your next move</h2>
          <p className="mt-2 text-xs leading-5 text-indigo-100/80">
            Use your resume insights to focus on the skills and achievements that matter.
          </p>
          <a
            href="#skills"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-indigo-200"
          >
            Explore your skills
            <ChevronRight size={14} />
          </a>
        </section>
      </div>
    </aside>
  );
}

function App() {
  const [result, setResult] = useState(null);
  const today = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
  const handleAnalyzeAnother = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f8] text-slate-800">
      <Navbar />

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-5 px-4 py-5 lg:px-6 xl:grid-cols-[205px_minmax(0,1fr)] 2xl:grid-cols-[205px_minmax(0,1fr)_280px]">
        <aside className="hidden xl:flex xl:flex-col" aria-label="Dashboard menu">
          <div className="sticky top-20 flex h-[calc(100vh-6.5rem)] flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Workspace
            </p>
            <nav className="space-y-1">
              {sidebarItems.map((item, index) => {
                const Icon = item.icon;
                const active = index === 0;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium transition ${
                      active
                        ? "bg-indigo-50 text-indigo-800"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon size={16} />
                    {item.label}
                    {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-600" />}
                  </a>
                );
              })}
            </nav>

            <div className="mt-auto">
              <div className="rounded-2xl bg-slate-50 p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                  <UploadCloud size={18} />
                </span>
                <h2 className="mt-3 text-xs font-semibold text-slate-800">
                  Ready for a fresh review?
                </h2>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">
                  Upload your latest resume to refresh your insights.
                </p>
                <a
                  href="#upload"
                  className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700"
                >
                  Upload resume
                  <ChevronRight size={13} />
                </a>
              </div>

              <a
                href="#notifications"
                className="mt-4 flex items-center gap-3 rounded-xl px-3 py-2 text-xs text-slate-500 hover:bg-slate-50"
              >
                <Bell size={16} />
                Notifications
              </a>
            </div>
          </div>
        </aside>

        <main id="overview" className="min-w-0 space-y-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[11px] text-slate-500">
                <span>ResumeAI</span>
                <ChevronRight size={13} />
                <span className="font-medium text-slate-700">Overview</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Resume score dashboard
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Review your resume strengths, skills, and opportunities.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 shadow-sm">
              <CalendarDays size={15} />
              {today}
            </div>
          </div>

          <ResumeUpload onResult={setResult} />
          {result && (
            <ResumeResult
              result={result}
              onAnalyzeAnother={handleAnalyzeAnother}
            />
          )}

          <footer className="pb-3 text-center text-[11px] text-slate-400">
            © 2026 ResumeAI · Resume insights are AI-generated and should be reviewed.
          </footer>
        </main>

        <NotificationPanel result={result} />
      </div>
    </div>
  );
}

export default App;
