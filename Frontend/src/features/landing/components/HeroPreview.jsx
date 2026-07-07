import { CheckCircle2, TrendingUp, FileText } from "lucide-react";

const HeroPreview = () => {
  return (
    <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">

      <div className="flex items-center justify-between">

        <h3 className="text-xl font-semibold text-white">
          AI Resume Analysis
        </h3>

        <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-400">
          Completed
        </span>

      </div>

      <div className="mt-6 rounded-2xl bg-zinc-800 p-4">

        <div className="flex items-center gap-3">

          <FileText className="text-blue-500"/>

          <div>

            <h4 className="font-medium text-white">
              Frontend_Resume.pdf
            </h4>

            <p className="text-xs text-zinc-400">
              Uploaded Successfully
            </p>

          </div>

        </div>

      </div>

      <div className="mt-8">

        <div className="flex justify-between">

          <span className="text-zinc-400">
            Match Score
          </span>

          <span className="font-bold text-green-400">
            92%
          </span>

        </div>

        <div className="mt-3 h-3 rounded-full bg-zinc-800">

          <div className="h-3 w-[92%] rounded-full bg-green-500"/>

        </div>

      </div>

      <div className="mt-8">

        <h4 className="mb-4 font-semibold text-white">
          Missing Skills
        </h4>

        <div className="space-y-3">

          <div className="flex items-center gap-3">

            <CheckCircle2
              size={18}
              className="text-blue-500"
            />

            <span className="text-zinc-300">
              Docker
            </span>

          </div>

          <div className="flex items-center gap-3">

            <CheckCircle2
              size={18}
              className="text-blue-500"
            />

            <span className="text-zinc-300">
              Jest Testing
            </span>

          </div>

          <div className="flex items-center gap-3">

            <TrendingUp
              size={18}
              className="text-blue-500"
            />

            <span className="text-zinc-300">
              System Design
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default HeroPreview;