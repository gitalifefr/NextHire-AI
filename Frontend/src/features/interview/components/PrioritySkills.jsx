const colors = {
  High: "bg-red-500/20 text-red-400",
  Medium: "bg-yellow-500/20 text-yellow-400",
  Low: "bg-green-500/20 text-green-400",
};

const PrioritySkills = ({ report }) => {
  return (
    <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <h2 className="mb-8 text-2xl font-bold">

        Top Priority Skills

      </h2>

      <div className="flex flex-wrap gap-4">

        {report.topPrioritySkills.map((skill) => (

          <div
            key={skill.skill}
            className={`rounded-xl px-5 py-4 ${colors[skill.priority]}`}
          >

            <p className="font-semibold">

              {skill.skill}

            </p>

            <p className="mt-2 text-sm">

              {skill.priority}

            </p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default PrioritySkills;