import {
  FileText,
  BrainCircuit,
  BarChart3,
  Sparkles,
} from "lucide-react";

const cards = [
  {
    title: "Reports",
    value: "12",
    icon: FileText,
    color: "text-blue-400",
  },
  {
    title: "ATS Score",
    value: "92%",
    icon: BarChart3,
    color: "text-green-400",
  },
  {
    title: "AI Questions",
    value: "480",
    icon: BrainCircuit,
    color: "text-purple-400",
  },
  {
    title: "Interview Ready",
    value: "Yes",
    icon: Sparkles,
    color: "text-yellow-400",
  },
];

const StatsCards = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {cards.map((card) => {

        const Icon = card.icon;

        return (

          <div
            key={card.title}
            className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6"
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-zinc-400">

                  {card.title}

                </p>

                <h2 className="mt-3 text-3xl font-bold">

                  {card.value}

                </h2>

              </div>

              <Icon
                className={card.color}
                size={32}
              />

            </div>

          </div>

        );
      })}

    </div>
  );
};

export default StatsCards;