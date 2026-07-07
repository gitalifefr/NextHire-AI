import {
  Calendar,
  ArrowRight,
  BarChart3,
} from "lucide-react";
import { useNavigate } from "react-router";

const RecentReports = ({ reports = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">
            Recent Interview Plans
          </h2>

          <p className="mt-2 text-zinc-400">
            Continue where you left off.
          </p>

        </div>

      </div>

      {reports.length === 0 ? (

        <div className="rounded-2xl border border-dashed border-zinc-700 p-10 text-center">

          <BarChart3
            size={45}
            className="mx-auto text-zinc-500"
          />

          <h3 className="mt-6 text-xl font-semibold">

            No reports yet

          </h3>

          <p className="mt-2 text-zinc-500">

            Generate your first AI interview strategy.

          </p>

        </div>

      ) : (

        <div className="space-y-5">

          {reports.map((report) => (

            <button
              key={report._id}
              onClick={() => navigate(`/interview/${report._id}`)}
              className="flex w-full items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition hover:border-blue-500 hover:bg-zinc-900"
            >

              <div>

                <h3 className="text-left text-lg font-semibold">

                  {report.title || "Untitled Position"}

                </h3>

                <div className="mt-2 flex items-center gap-2 text-sm text-zinc-500">

                  <Calendar size={14} />

                  {new Date(report.createdAt).toLocaleDateString()}

                </div>

              </div>

              <div className="flex items-center gap-6">

                <div
                  className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                    report.matchScore >= 80
                      ? "bg-green-500/10 text-green-400"
                      : report.matchScore >= 60
                      ? "bg-yellow-500/10 text-yellow-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >

                  {report.matchScore}%

                </div>

                <ArrowRight size={20} />

              </div>

            </button>

          ))}

        </div>

      )}

    </div>
  );
};

export default RecentReports;