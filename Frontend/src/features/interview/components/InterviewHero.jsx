import {
  Building2,
  CalendarDays,
  Gauge,
  Target,
} from "lucide-react";

const InterviewHero = ({ report }) => {

  return (

    <section className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-blue-950/30 p-8">

      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

        {/* LEFT */}

        <div>

          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">

            <Building2 size={16} />

            {report.company}

          </div>

          <h1 className="mt-5 text-4xl font-bold text-white">

            {report.title}

          </h1>

          <p className="mt-3 max-w-3xl text-zinc-400">

            AI Generated Interview Report

          </p>

        </div>

        {/* RIGHT */}

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">

            <Target className="mb-3 text-blue-500" />

            <p className="text-sm text-zinc-400">

              Match Score

            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">

              {report.matchScore}%

            </h2>

          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">

            <Gauge className="mb-3 text-yellow-500" />

            <p className="text-sm text-zinc-400">

              Difficulty

            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">

              {report.difficulty}

            </h2>

          </div>

          <div className="col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">

            <CalendarDays className="mb-3 text-green-500" />

            <p className="text-sm text-zinc-400">

              Estimated Preparation

            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">

              {report.estimatedPreparationDays} Days

            </h2>

          </div>

        </div>

      </div>

    </section>

  );

};

export default InterviewHero;