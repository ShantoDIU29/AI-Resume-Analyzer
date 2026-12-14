import {
  AlertCircle,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  FileText,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const categoryConfig = [
  {
    key: "atsCompatibility",
    label: "ATS Compatibility",
    shortLabel: "ATS",
    color: "bg-indigo-600",
  },
  {
    key: "impactMetrics",
    label: "Impact Metrics",
    shortLabel: "Impact",
    color: "bg-sky-500",
  },
  {
    key: "titleAlignment",
    label: "Title Alignment",
    shortLabel: "Titles",
    color: "bg-violet-500",
  },
  {
    key: "storytelling",
    label: "Storytelling",
    shortLabel: "Story",
    color: "bg-emerald-500",
  },
];

function ResumeResult({ result }) {
  const analysis = result?.analysis ?? {};
  const score = Number.isFinite(analysis.score)
    ? Math.min(100, Math.max(0, analysis.score))
    : null;
  const scoreOutOfTen =
    score === null ? null : Number((score / 10).toFixed(2));
  const categories = categoryConfig.map((category) => {
    const rawScore = analysis.categoryScores?.[category.key];

    return {
      ...category,
      value: Number.isFinite(rawScore)
        ? Math.min(10, Math.max(0, rawScore))
        : null,
    };
  });
  const skills = Array.isArray(analysis.skills) ? analysis.skills : [];
  const strengths = Array.isArray(analysis.strengths)
    ? analysis.strengths
    : [];
  const weaknesses = Array.isArray(analysis.weaknesses)
    ? analysis.weaknesses
    : [];
  const missingSkills = Array.isArray(analysis.missingSkills)
    ? analysis.missingSkills
    : [];
  const suggestions = Array.isArray(analysis.suggestions)
    ? analysis.suggestions
    : [];
  const improvements =
    Array.isArray(analysis.improvements) && analysis.improvements.length > 0
      ? analysis.improvements
      : [...weaknesses, ...missingSkills, ...suggestions];
  const progress = score === null ? 0 : (score / 100) * 270;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 2xl:grid-cols-[240px_minmax(0,1fr)]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-800">Resume Score</h2>
            <span className="rounded-lg bg-slate-50 p-2 text-slate-500">
              <Award size={16} />
            </span>
          </div>

          <div className="my-5 flex justify-center">
            <div
              className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(from 135deg, #2563eb 0deg ${progress}deg, #e2e8f0 ${progress}deg 270deg, transparent 270deg 360deg)`,
              }}
              role="progressbar"
              aria-label="Overall resume score"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={score ?? 0}
            >
              <div className="flex h-[124px] w-[124px] flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-semibold tracking-tight text-slate-800">
                  {scoreOutOfTen ?? "—"}
                </span>
                <span className="mt-1 text-xs text-slate-500">out of 10</span>
              </div>
            </div>
          </div>

          <p className="text-center text-[11px] text-slate-500">
            {score === null
              ? "Upload a resume to calculate your score."
              : "AI-generated estimate based on your resume."}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] text-slate-500">Pages</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {result?.totalPages ?? "—"}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] text-slate-500">Skills identified</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {skills.length || "—"}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp size={17} className="text-indigo-700" />
                <h2 className="text-sm font-bold text-slate-800">
                  Resume score breakdown
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Performance across key resume dimensions
              </p>
            </div>
            <span className="hidden rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-medium text-indigo-700 sm:inline-flex">
              4 categories
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {categories.map((category) => (
              <div key={category.key}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-600">{category.label}</span>
                  <span className="text-xs font-semibold text-slate-800">
                    {category.value === null ? "—" : `${category.value}/10`}
                  </span>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-label={category.label}
                  aria-valuemin={0}
                  aria-valuemax={10}
                  aria-valuenow={category.value ?? 0}
                >
                  <div
                    className={`h-full rounded-full transition-all ${category.color}`}
                    style={{
                      width: `${category.value === null ? 0 : category.value * 10}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-4 2xl:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
        <section
          id="skills"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Target size={17} className="text-indigo-700" />
                <h2 className="text-sm font-bold text-slate-800">Your skills</h2>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Skills identified from the uploaded resume
              </p>
            </div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-semibold text-indigo-700">
              {skills.length} found
            </span>
          </div>

          {skills.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {skills.slice(0, 3).map((skill, index) => {
                const cardColors = [
                  "bg-indigo-50 text-indigo-800",
                  "bg-rose-50 text-rose-800",
                  "bg-emerald-50 text-emerald-800",
                ];

                return (
                  <article
                    key={`${skill}-${index}`}
                    className={`min-h-28 rounded-xl p-4 ${cardColors[index % cardColors.length]}`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/80">
                      {index === 0 ? (
                        <Sparkles size={16} />
                      ) : index === 1 ? (
                        <Briefcase size={16} />
                      ) : (
                        <Target size={16} />
                      )}
                    </span>
                    <h3 className="mt-3 text-xs font-semibold">{skill}</h3>
                    <p className="mt-1 text-[10px] opacity-70">Found in your resume</p>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
              <Target className="mx-auto text-slate-400" size={20} />
              <p className="mt-2 text-xs text-slate-500">
                Your identified skills will appear here after analysis.
              </p>
            </div>
          )}

          {skills.length > 3 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.slice(3).map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="rounded-full bg-slate-100 px-3 py-1 text-[10px] text-slate-600"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          {missingSkills.length > 0 && (
            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                Skills to build
              </p>
              <div className="flex flex-wrap gap-2">
                {missingSkills.slice(0, 5).map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-medium text-orange-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        <section
          id="analytics"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp size={17} className="text-indigo-700" />
                <h2 className="text-sm font-bold text-slate-800">Analytics</h2>
              </div>
              <p className="mt-1 text-xs text-slate-500">Category score comparison</p>
            </div>
            <span className="rounded-lg bg-slate-50 p-2 text-slate-500">
              <BarChart3 size={15} />
            </span>
          </div>

          <div className="mt-5">
            <div className="relative h-32 border-b border-l border-slate-200">
              <div className="absolute inset-x-0 top-0 border-t border-dashed border-slate-200" />
              <div className="absolute inset-x-0 top-1/3 border-t border-dashed border-slate-200" />
              <div className="absolute inset-x-0 top-2/3 border-t border-dashed border-slate-200" />
              <div className="absolute inset-0 flex items-end justify-around gap-2 px-3">
                {categories.map((category) => (
                  <div
                    key={category.key}
                    className="flex h-full flex-1 items-end justify-center"
                    title={`${category.label}: ${category.value ?? "No score"}`}
                  >
                    <div
                      className={`w-7 rounded-t-md ${category.color}`}
                      style={{
                        height: `${category.value === null ? 0 : category.value * 10}%`,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {categories.map((category) => (
                <span
                  key={category.key}
                  className="truncate text-center text-[9px] text-slate-500"
                  title={category.label}
                >
                  {category.shortLabel}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 p-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-indigo-700">
              <FileText size={15} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-semibold text-slate-700">
                {result?.fileName || "No resume analyzed yet"}
              </p>
              <p className="text-[10px] text-slate-500">
                {result
                  ? `${result.totalPages ?? "—"} pages analyzed`
                  : "Upload a PDF to see your insights"}
              </p>
            </div>
          </div>
        </section>
      </div>

      <div id="analysis" className="grid gap-4 2xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="text-emerald-600" size={17} />
            <h2 className="text-sm font-bold text-slate-800">Top strengths</h2>
          </div>
          {strengths.length > 0 ? (
            <ul className="space-y-3">
              {strengths.slice(0, 4).map((item, index) => (
                <li
                  key={`${item}-${index}`}
                  className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                >
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
              Strengths will be listed here after your resume is analyzed.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <AlertCircle className="text-orange-500" size={17} />
            <h2 className="text-sm font-bold text-slate-800">
              Recommended improvements
            </h2>
          </div>
          {improvements.length > 0 ? (
            <ul className="space-y-3">
              {improvements.slice(0, 4).map((item, index) => (
                <li
                  key={`${item}-${index}`}
                  className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                >
                  <span className="mt-0.5 shrink-0 font-bold text-orange-500">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
              Personalized suggestions will appear after your resume is analyzed.
            </p>
          )}
        </section>
      </div>

      {analysis.summary && (
        <details className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700 shadow-sm">
          <summary className="cursor-pointer font-semibold">
            Resume summary
          </summary>
          <p className="mt-3 text-xs leading-6 text-slate-600">{analysis.summary}</p>
        </details>
      )}
    </div>
  );
}

export default ResumeResult;
