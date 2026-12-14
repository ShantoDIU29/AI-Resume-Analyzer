

import { UploadCloud, Sparkles, FileCheck } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-7">
          <Sparkles size={16} />
          AI-Powered Resume Analysis
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
          Build a Resume That
          <span className="text-indigo-600"> Gets You Hired</span>
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6 leading-8">
          Upload your resume and let AI analyze your skills,
          identify weaknesses, and provide smart suggestions
          to improve your career opportunities.
        </p>

        {/* Upload Button */}
        <div id="upload" className="mt-9">
          <button className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-indigo-200 transition">
            <UploadCloud size={22} />
            Upload Your Resume
          </button>
        </div>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-7 mt-12 text-gray-600 text-sm">
          <div className="flex items-center gap-2">
            <FileCheck className="text-green-600" size={18} />
            PDF Supported
          </div>

          <div className="flex items-center gap-2">
            <Sparkles className="text-indigo-600" size={18} />
            AI Analysis
          </div>

          <div className="flex items-center gap-2">
            <FileCheck className="text-green-600" size={18} />
            Instant Feedback
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
