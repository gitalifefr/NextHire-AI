import {
  CalendarCheck2,
} from "lucide-react";

const RoadmapTimeline = ({ report }) => {

  return (

    <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <h2 className="mb-10 text-2xl font-bold">

        AI Learning Roadmap

      </h2>

      <div className="space-y-8">

        {report.preparationPlan.map((day) => (

          <div
            key={day.day}
            className="flex gap-6"
          >

            <div className="flex flex-col items-center">

              <div
                className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600"
              >

                <CalendarCheck2 size={20} />

              </div>

              <div
                className="mt-2 h-full w-[2px] bg-zinc-700"
              />

            </div>

            <div className="flex-1 rounded-2xl bg-zinc-950 p-6">

              <h3 className="text-xl font-semibold">

                Day {day.day}

              </h3>

              <p className="mt-2 text-blue-400">

                {day.focus}

              </p>

              <ul className="mt-5 space-y-3">

                {day.tasks.map((task) => (

                  <li
                    key={task}
                    className="list-disc text-zinc-400"
                  >

                    {task}

                  </li>

                ))}

              </ul>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

};

export default RoadmapTimeline;