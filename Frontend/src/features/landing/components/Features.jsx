import {
  FileSearch,
  BrainCircuit,
  Target,
  FileText,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: FileSearch,
    title: "Resume Analysis",
    description:
      "AI reviews your resume and identifies weak sections, missing keywords and improvement opportunities.",
  },
  {
    icon: Target,
    title: "Job Match Score",
    description:
      "Compare your resume with any job description and instantly receive a compatibility score.",
  },
  {
    icon: BrainCircuit,
    title: "AI Interview Questions",
    description:
      "Generate personalized interview questions based on your resume and target role.",
  },
  {
    icon: FileText,
    title: "ATS Optimization",
    description:
      "Improve ATS compatibility with keyword suggestions and formatting recommendations.",
  },
  {
    icon: BarChart3,
    title: "Skill Gap Analysis",
    description:
      "Understand which skills you're missing before applying for your dream job.",
  },
  {
    icon: BrainCircuit,
    title: "Career Insights",
    description:
      "Receive AI recommendations on technologies, projects and learning paths.",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="bg-zinc-950 py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            Features
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Everything you need to crack your next interview
          </h2>

          <p className="mt-6 text-lg text-zinc-400">
            NextHire combines resume intelligence, ATS optimization and AI
            interview preparation into one modern platform.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className="group rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition-all hover:border-blue-500/40"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10">

                  <Icon
                    size={28}
                    className="text-blue-500"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {feature.description}
                </p>

                <button
                  className="mt-8 flex items-center gap-2 text-blue-400 transition-all group-hover:gap-3"
                >
                  Learn More

                  <ArrowRight size={18} />

                </button>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Features;