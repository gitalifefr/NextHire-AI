import { useNavigate } from "react-router";
import { useInterview } from "../hooks/useInterview";

import DashboardLayout from "../components/DashboardLayout";
import StatsCards from "../components/StatsCards";
import UploadCard from "../components/UploadCard";
import RecentReports from "../components/RecentReports";
import AITips from "../components/AITips";

const Dashboard = () => {
  const navigate = useNavigate();

  const {
    loading,
    interviewReports,
    generateInterview,
  } = useInterview();

  const handleGenerate = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }) => {
    const data = await generateInterview({
      jobDescription,
      selfDescription,
      resumeFile,
    });

    if (data?._id) {
      navigate(`/interview/${data._id}`);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="text-center">

            <div className="mx-auto mb-6 h-12 w-12 animate-spin rounded-full border-4 border-zinc-700 border-t-blue-500" />

            <h2 className="text-2xl font-semibold">

              Preparing your dashboard...

            </h2>

          </div>

        </div>

      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="space-y-8">

        {/* Welcome */}

        <div>

          <h1 className="text-4xl font-bold">

            Welcome back 👋

          </h1>

          <p className="mt-2 text-zinc-400">

            Generate interview plans, analyze resumes and
            improve your interview performance.

          </p>

        </div>

        {/* Stats */}

        <StatsCards />

        {/* Upload + AI Tips */}

        <div className="grid gap-8 xl:grid-cols-3">

          <div className="xl:col-span-2">

            <UploadCard
              onGenerate={handleGenerate}
            />

          </div>

          <AITips />

        </div>

        {/* Recent Reports */}

        <RecentReports
          reports={interviewReports}
        />

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;