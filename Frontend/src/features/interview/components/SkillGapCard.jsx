const colors = {
  High: "border-red-500",
  Medium: "border-yellow-500",
  Low: "border-green-500",
};

const SkillGapCard = ({ report }) => {
  return (
    <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <h2 className="mb-8 text-2xl font-bold">

        Missing Skills

      </h2>

      <div className="space-y-5">

        {report.skillGaps.map((gap) => (

          <div
            key={gap.skill}
            className={`rounded-2xl border-l-4 bg-zinc-950 p-5 ${colors[gap.priority]}`}
          >

            <div className="flex items-center justify-between">

              <h3 className="font-semibold">

                {gap.skill}

              </h3>

              <span>

                {gap.priority}

              </span>

            </div>

            <p className="mt-3 text-zinc-400">

              {gap.reason}

            </p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default SkillGapCard;