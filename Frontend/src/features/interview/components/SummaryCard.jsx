import { Sparkles } from "lucide-react";

const SummaryCard = ({ report }) => {
  return (
    <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <div className="mb-6 flex items-center gap-3">

        <Sparkles className="text-blue-500" />

        <h2 className="text-2xl font-bold">
          AI Summary
        </h2>

      </div>

      <p className="leading-8 text-zinc-300">

        {report.summary}

      </p>

      <div className="mt-8 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6">

        <h3 className="font-semibold text-blue-400">

          Overall Verdict

        </h3>

        <p className="mt-3 leading-7 text-zinc-300">

          {report.overallVerdict}

        </p>

      </div>

    </section>
  );
};

export default SummaryCard;