
import {
  Target,
  Brain,
  TrendingUp,
  Briefcase,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Resume Score",
    description:
      "Get an AI-powered score to understand how strong your resume is.",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description:
      "Discover your strengths and weaknesses with intelligent AI analysis.",
  },
  {
    icon: TrendingUp,
    title: "Skill Gap Analysis",
    description:
      "Identify missing skills and get recommendations for improvement.",
  },
  {
    icon: Briefcase,
    title: "Job Matching",
    description:
      "Compare your resume with job descriptions to find skill matches.",
  },
];

function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-indigo-600 font-semibold mb-3">
            OUR FEATURES
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Everything You Need to Improve Your Resume
          </h2>

          <p className="text-gray-500 mt-4">
            Smart tools to help you build a better career.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="p-7 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="bg-indigo-50 text-indigo-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-500 leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Features;
