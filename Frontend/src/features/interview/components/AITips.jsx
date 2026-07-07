import {
  Sparkles,
  Lightbulb,
  BrainCircuit,
} from "lucide-react";

const tips = [
  "Tailor every resume to the job description.",
  "Quantify achievements with measurable impact.",
  "Practice behavioral questions using the STAR method.",
  "Research the company before every interview.",
];

const AITips = () => {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <div className="flex items-center gap-3">

        <Sparkles className="text-blue-500" />

        <h2 className="text-2xl font-bold">

          AI Career Tips

        </h2>

      </div>

      <div className="mt-8 space-y-5">

        {tips.map((tip) => (

          <div
            key={tip}
            className="flex gap-4 rounded-2xl bg-zinc-950 p-4"
          >

            <Lightbulb
              className="mt-1 text-yellow-400"
              size={20}
            />

            <p className="text-zinc-300">

              {tip}

            </p>

          </div>

        ))}

      </div>

      <div className="mt-10 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-5">

        <div className="flex items-center gap-3">

          <BrainCircuit className="text-blue-400" />

          <h3 className="font-semibold">

            AI Recommendation

          </h3>

        </div>

        <p className="mt-3 text-sm text-zinc-300">

          Upload a resume instead of typing your profile.
          Gemini can generate much more accurate interview
          questions from structured resume data.

        </p>

      </div>

    </div>
  );
};

export default AITips;