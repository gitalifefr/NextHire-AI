import { motion } from "framer-motion";
import {
  Upload,
  FileSearch,
  BrainCircuit,
  Trophy,
} from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Resume",
    description:
      "Upload your latest resume in PDF format.",
  },
  {
    icon: FileSearch,
    title: "Paste Job Description",
    description:
      "Compare your resume with the job you're applying for.",
  },
  {
    icon: BrainCircuit,
    title: "AI Analysis",
    description:
      "Get ATS score, missing skills and personalized interview questions.",
  },
  {
    icon: Trophy,
    title: "Ace Interviews",
    description:
      "Practice with AI and improve your confidence before interviews.",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="bg-zinc-900 py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            How It Works
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Interview preparation in four simple steps
          </h2>

          <p className="mt-6 text-lg text-zinc-400">
            NextHire guides you from resume upload to interview readiness using AI.
          </p>
        </motion.div>

        <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative rounded-3xl border border-zinc-800 bg-zinc-950 p-8"
              >

                <div className="absolute -top-5 left-8 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {index + 1}
                </div>

                <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10">
                  <Icon className="text-blue-500" size={30} />
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {step.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;