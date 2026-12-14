
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

import {
  UploadCloud,
  FileText,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const analysis = result?.analysis;
  const overallScore = Number.isFinite(analysis?.score)
    ? Number((Math.min(100, Math.max(0, analysis.score)) / 10).toFixed(2))
    : null;
  const categoryScores = [
    {
      label: "ATS Compatibility",
      value: analysis?.categoryScores?.atsCompatibility,
      color: "bg-emerald-500",
    },
    {
      label: "Impact Metrics",
      value: analysis?.categoryScores?.impactMetrics,
      color: "bg-orange-400",
    },
    {
      label: "Title Alignment",
      value: analysis?.categoryScores?.titleAlignment,
      color: "bg-teal-500",
    },
    {
      label: "Storytelling",
      value: analysis?.categoryScores?.storytelling,
      color: "bg-green-600",
    },
  ].map((category) => ({
    ...category,
    value: Number.isFinite(category.value)
      ? Math.min(10, Math.max(0, category.value))
      : null,
  }));
  const strengths = Array.isArray(analysis?.strengths)
    ? analysis.strengths
    : [];
  const previousImprovements = [
    ...(Array.isArray(analysis?.weaknesses) ? analysis.weaknesses : []),
    ...(Array.isArray(analysis?.missingSkills) ? analysis.missingSkills : []),
    ...(Array.isArray(analysis?.suggestions) ? analysis.suggestions : []),
  ];
  const improvements =
    Array.isArray(analysis?.improvements) && analysis.improvements.length > 0
      ? analysis.improvements
      : previousImprovements;

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError("");

    if (rejectedFiles.length > 0) {
      setError("Please upload a valid PDF file under 5 MB.");
      return;
    }

    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } =
    useDropzone({
      onDrop,
      accept: {
        "application/pdf": [".pdf"],
      },
      maxSize: 5 * 1024 * 1024,
      multiple: false,
      noClick: true,
      noKeyboard: true,
    });

  const removeFile = () => {
    setFile(null);
    setError("");
  };

 
const handleAnalyze = async () => {
  if (!file) {
    setError("Please upload your resume first.");
    return;
  }

  try {
    setLoading(true);
    setError("");
    setResult(null);

    // Create FormData
    const formData = new FormData();

    formData.append("resume", file);

    // Send PDF to backend
    const response = await fetch("/api/resume/analyze", {
      method: "POST",
      body: formData,
    });

    const responseText = await response.text();
    let data;

    try {
      data = responseText ? JSON.parse(responseText) : null;
    } catch {
      throw new Error(
        `The server returned an invalid response (${response.status}).`
      );
    }

    if (!response.ok) {
      throw new Error(
        data?.message ||
          `The server returned status ${response.status}. Check that the backend is running.`
      );
    }

    if (!data || typeof data !== "object") {
      throw new Error("The server returned an empty response. Please try again.");
    }

    setResult(data);

  } catch (error) {
    setError(
      error instanceof TypeError
        ? "Cannot connect to the backend server. Please start the server and try again."
        : error.message
    );

  } finally {
    setLoading(false);
  }
};


  return (
    <section id="upload" className="py-20 px-6 bg-indigo-50">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            Analyze Your Resume
          </h2>

          <p className="text-gray-600 mt-3">
            Upload your PDF resume and get AI-powered feedback.
          </p>
        </div>

        <div
          {...getRootProps()}
          className={`bg-white border-2 border-dashed rounded-2xl p-10 text-center transition ${
            isDragActive
              ? "border-indigo-600 bg-indigo-50"
              : "border-gray-300"
          }`}
        >
          <input {...getInputProps()} />

          {!file ? (
            <>
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5">
                <UploadCloud size={30} className="text-indigo-600" />
              </div>

              <h3 className="text-xl font-semibold text-gray-800">
                {isDragActive
                  ? "Drop your resume here"
                  : "Drag & Drop Your Resume"}
              </h3>

              <p className="text-gray-500 mt-3">
                or click the button below to browse files
              </p>

              <button
                type="button"
                onClick={open}
                className="mt-6 bg-indigo-600 text-white px-7 py-3 rounded-lg hover:bg-indigo-700"
              >
                Browse Files
              </button>

              <p className="text-gray-400 text-sm mt-5">
                Supported format: PDF | Maximum size: 5 MB
              </p>
            </>
          ) : (
            <div className="flex items-center gap-4 text-left">
              <div className="bg-indigo-100 p-4 rounded-xl">
                <FileText className="text-indigo-600" size={30} />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 truncate">
                  {file.name}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>

                <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
                  <CheckCircle size={15} />
                  PDF uploaded successfully
                </p>
              </div>

              <button
                type="button"
                onClick={removeFile}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                aria-label="Remove file"
              >
                <X size={22} />
              </button>
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-600 mt-4 flex items-center justify-center gap-2">
            <AlertCircle size={18} />
            {error}
          </p>
        )}

        <div className="text-center mt-7">
         <button
  onClick={handleAnalyze}
  disabled={!file || loading}
  className="bg-indigo-600 text-white px-10 py-4 rounded-xl font-semibold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
>
  {loading ? "Analyzing..." : "Analyze Resume"}
</button>
{analysis && (
  <div className="mt-8 space-y-4 text-left">
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle size={13} className="text-emerald-700" />
        </span>
        Overall Resume Score
      </h3>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex shrink-0 items-baseline gap-1">
          <span className="text-3xl font-bold leading-none text-emerald-700">
            {overallScore ?? "—"}
          </span>
          <span className="text-sm text-slate-500">/10</span>
        </div>
        <div
          className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-label="Overall resume score"
          aria-valuemin={0}
          aria-valuemax={10}
          aria-valuenow={overallScore ?? 0}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-300 via-lime-300 to-emerald-600"
            style={{ width: `${overallScore === null ? 0 : overallScore * 10}%` }}
          />
        </div>
      </div>

      <div className="mt-4">
        <h4 className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          <FileText size={13} className="text-orange-400" />
          Category Scores
        </h4>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          {categoryScores.map((category) => (
            <div key={category.label} className="min-w-0">
              <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
                <span className="truncate text-slate-600">{category.label}</span>
                <span className="shrink-0 font-semibold text-slate-700">
                  {category.value === null ? "—" : `${category.value}/10`}
                </span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-slate-200"
                role="progressbar"
                aria-label={category.label}
                aria-valuemin={0}
                aria-valuemax={10}
                aria-valuenow={category.value ?? 0}
              >
                <div
                  className={`h-full rounded-full ${category.color}`}
                  style={{
                    width: `${category.value === null ? 0 : category.value * 10}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <div className="grid gap-4 md:grid-cols-2">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <CheckCircle size={15} className="text-emerald-600" />
          Top Strengths
        </h3>
        <ul className="space-y-2">
          {strengths.map((item, index) => (
            <li key={`${item}-${index}`} className="flex gap-2 text-xs leading-5 text-slate-700">
              <CheckCircle size={13} className="mt-0.5 shrink-0 text-emerald-600" />
              <span>{item}</span>
            </li>
          ))}
          {strengths.length === 0 && (
            <li className="text-xs text-slate-500">No strengths were returned.</li>
          )}
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <AlertCircle size={15} className="text-orange-500" />
          Recommended Improvements
        </h3>
        <ul className="space-y-2">
          {improvements.map((item, index) => (
            <li key={`${item}-${index}`} className="flex gap-2 text-xs leading-5 text-slate-700">
              <span className="mt-0.5 shrink-0 font-bold text-orange-500">›</span>
              <span>{item}</span>
            </li>
          ))}
          {improvements.length === 0 && (
            <li className="text-xs text-slate-500">No improvements were returned.</li>
          )}
        </ul>
      </section>
    </div>

    {(analysis.summary || Array.isArray(analysis.skills)) && (
      <details className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-700">
        <summary className="cursor-pointer font-semibold">
          Resume summary and identified skills
        </summary>
        {analysis.summary && <p className="mt-3 leading-6">{analysis.summary}</p>}
        {Array.isArray(analysis.skills) && analysis.skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {analysis.skills.map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-800"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </details>
    )}
  </div>
)}
        </div>

      </div>
    </section>
  );
}

export default ResumeUpload;
