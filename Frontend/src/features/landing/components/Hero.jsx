import { ArrowRight, Sparkles, FileText, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import Button from "../../../components/ui/Button";
import HeroPreview from "./HeroPreview";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-zinc-950">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center gap-20 px-6 py-20 lg:flex-row">

        {/* LEFT SIDE */}
        <div className="flex-1 text-center lg:text-left">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400"
          >
            <Sparkles size={16} />
            AI Powered Interview Preparation
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl"
          >
            Ace Every{" "}
            <span className="text-blue-500">
              Technical Interview
            </span>{" "}
            with AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 lg:mx-0 mx-auto"
          >
            Upload your resume, compare it against any job description,
            discover missing skills, receive ATS insights, and generate
            personalized interview questions powered by Gemini AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start"
          >
            <Link to="/register">
              <Button>
                Get Started
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>

            <Link to="/login">
              <Button variant="outline">
                Login
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3"
          >

            <div className="flex items-center gap-3">

              <FileText className="text-blue-500" />

              <div>

                <h3 className="font-semibold text-white">
                  ATS Resume
                </h3>

                <p className="text-sm text-zinc-400">
                  AI Resume Review
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <BrainCircuit className="text-blue-500" />

              <div>

                <h3 className="font-semibold text-white">
                  Smart Questions
                </h3>

                <p className="text-sm text-zinc-400">
                  Personalized Interviews
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <Sparkles className="text-blue-500" />

              <div>

                <h3 className="font-semibold text-white">
                  Match Score
                </h3>

                <p className="text-sm text-zinc-400">
                  Skill Gap Analysis
                </p>

              </div>

            </div>

          </motion.div>

        </div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-1 justify-center"
        >
          <HeroPreview />
        </motion.div>

      </div>

    </section>
  );
};

export default Hero;