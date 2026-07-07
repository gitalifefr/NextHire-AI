import {
  CheckCircle2,
  XCircle,
} from "lucide-react";

const StrengthsWeaknesses = ({ report }) => {
  return (
    <section className="grid gap-8 lg:grid-cols-2">

      <div className="rounded-3xl border border-green-500/20 bg-zinc-900 p-8">

        <div className="mb-6 flex items-center gap-3">

          <CheckCircle2 className="text-green-400" />

          <h2 className="text-2xl font-bold">

            Strengths

          </h2>

        </div>

        <div className="space-y-4">

          {report.strengths.map((item) => (

            <div
              key={item}
              className="rounded-xl bg-zinc-950 p-4"
            >

              {item}

            </div>

          ))}

        </div>

      </div>

      <div className="rounded-3xl border border-red-500/20 bg-zinc-900 p-8">

        <div className="mb-6 flex items-center gap-3">

          <XCircle className="text-red-400" />

          <h2 className="text-2xl font-bold">

            Weaknesses

          </h2>

        </div>

        <div className="space-y-4">

          {report.weaknesses.map((item) => (

            <div
              key={item}
              className="rounded-xl bg-zinc-950 p-4"
            >

              {item}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default StrengthsWeaknesses;