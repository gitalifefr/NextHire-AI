import { motion } from "framer-motion";
import { BriefcaseBusiness, Sparkles } from "lucide-react";

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-zinc-950">

      {/* Left Side */}

      <div className="hidden w-1/2 items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 lg:flex">

        <div className="max-w-md text-white">

          <div className="mb-10 flex items-center gap-3">

            <BriefcaseBusiness size={42} />

            <h1 className="text-4xl font-bold">
              NextHire
            </h1>

          </div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold leading-tight"
          >
            Your AI
            <br />
            Career Copilot.
          </motion.h2>

          <p className="mt-8 text-lg text-blue-100">
            Analyze resumes, compare job descriptions,
            generate interview questions and prepare
            smarter with AI.
          </p>

          <div className="mt-14 space-y-5">

            <div className="flex items-center gap-4">

              <Sparkles className="text-yellow-300" />

              <span>AI Resume Analysis</span>

            </div>

            <div className="flex items-center gap-4">

              <Sparkles className="text-yellow-300" />

              <span>ATS Optimization</span>

            </div>

            <div className="flex items-center gap-4">

              <Sparkles className="text-yellow-300" />

              <span>Personalized Interview Questions</span>

            </div>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="flex flex-1 items-center justify-center p-8">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900/80 p-10 backdrop-blur-xl"
        >

          <h2 className="text-4xl font-bold text-white">

            {title}

          </h2>

          <p className="mt-3 text-zinc-400">

            {subtitle}

          </p>

          <div className="mt-8">

            {children}

          </div>

        </motion.div>

      </div>

    </main>
  );
};

export default AuthLayout;