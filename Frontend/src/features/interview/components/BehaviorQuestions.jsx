import { ChevronDown } from "lucide-react";
import { useState } from "react";

const BehaviorQuestions = ({ report }) => {

  const [open, setOpen] = useState(null);

  return (

    <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <h2 className="mb-8 text-2xl font-bold">

        Behavioral Questions

      </h2>

      <div className="space-y-5">

        {report.behavioralQuestions.map((q, index) => (

          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-zinc-800"
          >

            <button
              onClick={() =>
                setOpen(index === open ? null : index)
              }
              className="flex w-full items-center justify-between bg-zinc-950 p-5 text-left"
            >

              <span className="font-semibold">

                {q.question}

              </span>

              <ChevronDown
                className={`transition ${
                  open === index
                    ? "rotate-180"
                    : ""
                }`}
              />

            </button>

            {open === index && (

              <div className="space-y-5 bg-zinc-900 p-6">

                <div>

                  <h3 className="font-semibold text-blue-400">

                    Purpose

                  </h3>

                  <p className="mt-2 text-zinc-400">

                    {q.intention}

                  </p>

                </div>

                <div>

                  <h3 className="font-semibold text-green-400">

                    Sample Answer

                  </h3>

                  <p className="mt-2 leading-7 text-zinc-300">

                    {q.answer}

                  </p>

                </div>

              </div>

            )}

          </div>

        ))}

      </div>

    </section>

  );

};

export default BehaviorQuestions;