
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
  Download,
} from "lucide-react";

import { jsPDF } from "jspdf";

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

function ResumeResult({ result, onAnalyzeAnother }) {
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

  const skills = Array.isArray(analysis.skills)
    ? analysis.skills
    : [];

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
    Array.isArray(analysis.improvements) &&
    analysis.improvements.length > 0
      ? analysis.improvements
      : [...weaknesses, ...missingSkills, ...suggestions];

  const progress = score === null ? 0 : (score / 100) * 270;

  // PDF Download Function
  const handleDownloadReport = () => {
    try {
      const doc = new jsPDF();

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      let y = 20;

      // Add text with automatic page handling
      const addText = (text, options = {}) => {
        const {
          fontSize = 11,
          bold = false,
          color = [60, 60, 60],
          indent = 0,
        } = options;

        doc.setFont("helvetica", bold ? "bold" : "normal");
        doc.setFontSize(fontSize);
        doc.setTextColor(...color);

        const lines = doc.splitTextToSize(
          String(text),
          pageWidth - 40 - indent
        );

        const lineHeight = fontSize * 0.45 + 2;

        if (y + lines.length * lineHeight > pageHeight - 20) {
          doc.addPage();
          y = 20;
        }

        doc.text(lines, 20 + indent, y);

        y += lines.length * lineHeight + 4;
      };

      // Header
      doc.setFillColor(79, 70, 229);
      doc.rect(0, 0, pageWidth, 40, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.setFont("helvetica", "bold");
      doc.text("AI Resume Analyzer", 20, 18);

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      doc.text("Professional Resume Analysis Report", 20, 28);

      y = 52;

      // Resume Information
      addText("RESUME INFORMATION", {
        fontSize: 14,
        bold: true,
        color: [79, 70, 229],
      });

      addText(`File Name: ${result?.fileName || "Resume PDF"}`);
      addText(`Total Pages: ${result?.totalPages ?? "Not available"}`);
      addText(`Report Date: ${new Date().toLocaleDateString()}`);

      y += 5;

      // Overall Score
      addText("OVERALL RESUME SCORE", {
        fontSize: 14,
        bold: true,
        color: [79, 70, 229],
      });

      addText(
        score === null ? "Score unavailable" : `${score}/100`,
        {
          fontSize: 20,
          bold: true,
          color: [79, 70, 229],
        }
      );

      y += 5;

      // Category Score Breakdown
      addText("CATEGORY SCORE BREAKDOWN", {
        fontSize: 14,
        bold: true,
        color: [79, 70, 229],
      });

      categories.forEach((category) => {
        addText(
          `${category.label}: ${
            category.value === null
              ? "Not available"
              : `${category.value}/10`
          }`
        );
      });

      y += 5;

      // Resume Summary
      addText("RESUME SUMMARY", {
        fontSize: 14,
        bold: true,
        color: [79, 70, 229],
      });

      addText(analysis.summary || "No summary available.");

      y += 5;

      // Report Sections
      const reportSections = [
        { title: "IDENTIFIED SKILLS", items: skills },
        { title: "STRENGTHS", items: strengths },
        { title: "WEAKNESSES", items: weaknesses },
        { title: "SKILLS TO IMPROVE", items: missingSkills },
        { title: "AI SUGGESTIONS", items: suggestions },
      ];

      reportSections.forEach((section) => {
        addText(section.title, {
          fontSize: 14,
          bold: true,
          color: [79, 70, 229],
        });

        if (section.items.length > 0) {
          section.items.forEach((item) => {
            addText(`- ${item}`, {
              indent: 3,
            });
          });
        } else {
          addText("No information available.");
        }

        y += 5;
      });

      // Footer
      addText("Generated by AI Resume Analyzer", {
        fontSize: 9,
        color: [120, 120, 120],
      });

      doc.save("AI-Resume-Analysis-Report.pdf");
    } catch (error) {
      console.error("PDF generation error:", error);
      alert("Unable to generate PDF report. Please try again.");
    }
  };

  const sections = [
    {
      title: "Top strengths",
      items: strengths,
      icon: CheckCircle2,
      color: "text-emerald-600",
    },
    {
      title: "Recommended improvements",
      items: improvements,
      icon: AlertCircle,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="space-y-4">

      {/* Download Button */}
      <div className="flex flex-wrap justify-end gap-3">
        <button
          onClick={handleDownloadReport}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Download size={17} />
          Download PDF Report
        </button>
        <button
          type="button"
          onClick={onAnalyzeAnother}
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          Analyze Another Resume
        </button>
      </div>

      {/* Score and Breakdown */}
      <div className="grid gap-4 2xl:grid-cols-[240px_minmax(0,1fr)]">

        {/* Resume Score */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-800">
              Resume Score
            </h2>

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

                <span className="mt-1 text-xs text-slate-500">
                  out of 10
                </span>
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
              <p className="text-[10px] text-slate-500">
                Skills identified
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {skills.length || "—"}
              </p>
            </div>
          </div>
        </section>

        {/* Score Breakdown */}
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
                  <span className="text-xs text-slate-600">
                    {category.label}
                  </span>

                  <span className="text-xs font-semibold text-slate-800">
                    {category.value === null
                      ? "—"
                      : `${category.value}/10`}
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
                      width: `${
                        category.value === null
                          ? 0
                          : category.value * 10
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Skills and Analytics */}
      <div className="grid gap-4 2xl:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">

        {/* Skills */}
        <section
          id="skills"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Target size={17} className="text-indigo-700" />

                <h2 className="text-sm font-bold text-slate-800">
                  Your skills
                </h2>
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

                    <h3 className="mt-3 text-xs font-semibold">
                      {skill}
                    </h3>

                    <p className="mt-1 text-[10px] opacity-70">
                      Found in your resume
                    </p>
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

        {/* Analytics */}
        <section
          id="analytics"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp size={17} className="text-indigo-700" />

                <h2 className="text-sm font-bold text-slate-800">
                  Analytics
                </h2>
              </div>

              <p className="mt-1 text-xs text-slate-500">
                Category score comparison
              </p>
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
                        height: `${
                          category.value === null
                            ? 0
                            : category.value * 10
                        }%`,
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

      {/* Strengths and Improvements */}
      <div id="analysis" className="grid gap-4 2xl:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <section
              key={section.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-2">
                <Icon className={section.color} size={17} />

                <h2 className="text-sm font-bold text-slate-800">
                  {section.title}
                </h2>
              </div>

              {section.items.length > 0 ? (
                <ul className="space-y-3">
                  {section.items.slice(0, 4).map((item, index) => (
                    <li
                      key={`${item}-${index}`}
                      className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                    >
                      <span className={`mt-0.5 shrink-0 ${section.color}`}>
                        •
                      </span>

                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
                  No information available.
                </p>
              )}
            </section>
          );
        })}
      </div>

      {/* Resume Summary */}
      {analysis.summary && (
        <details className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700 shadow-sm">
          <summary className="cursor-pointer font-semibold">
            Resume summary
          </summary>

          <p className="mt-3 text-xs leading-6 text-slate-600">
            {analysis.summary}
          </p>
        </details>
      )}

    </div>
  );
}

export default ResumeResult;
