
import { Bell, FileText, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1600px] items-center gap-5 px-4 py-3 lg:px-6">
        <a href="#overview" className="flex shrink-0 items-center gap-2.5">
          <span className="rounded-xl bg-indigo-700 p-2">
            <FileText className="text-white" size={20} />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Resume<span className="text-indigo-700">AI</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden flex-1 items-center gap-2 overflow-x-auto md:flex"
        >
          <a
            href="#overview"
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white"
          >
            Overview
          </a>
          <a
            href="#analysis"
            className="rounded-full px-4 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Assessments
          </a>
          <a
            href="#upload"
            className="rounded-full px-4 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Tools
          </a>
          <a
            href="#analytics"
            className="rounded-full px-4 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Analytics
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <label className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-slate-400 lg:flex">
            <Search size={15} />
            <span className="sr-only">Search dashboard</span>
            <input
              type="search"
              placeholder="Search..."
              className="w-28 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
          <a
            href="#notifications"
            aria-label="View notifications"
            className="relative rounded-full p-2 text-slate-600 transition hover:bg-slate-100"
          >
            <Bell size={18} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange-500" />
          </a>
          <div
            aria-label="ResumeAI profile"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-800"
          >
            RA
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
