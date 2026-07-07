import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";

import { useInterview } from "../hooks/useInterview";

import Spinner from "../../../components/ui/Spinner";

import InterviewHero from "../components/InterviewHero";
import SummaryCard from "../components/SummaryCard";
import StrengthsWeaknesses from "../components/StrengthsWeaknesses";
import PrioritySkills from "../components/PrioritySkills";
import SkillGapCard from "../components/SkillGapCard";
import TechnicalQuestions from "../components/TechnicalQuestions";
import BehaviorQuestions from "../components/BehaviorQuestions";
import RoadmapTimeline from "../components/RoadmapTimeline";
import Resources from "../components/Resources";
import { Download } from "lucide-react";
import Button from "../../../components/ui/Button";

const Interview = () => {

  const { interviewId } = useParams();

  const navigate = useNavigate();

  const {
    interviewReport,
    loading,
    getInterviewReport,
    downloadResumePdf,
  } = useInterview();

  useEffect(() => {

    if (!interviewId) return;

    getInterviewReport(interviewId);

  }, [interviewId]);

  if (loading) {

    return (

      <main className="flex min-h-screen items-center justify-center bg-zinc-950">

        <Spinner />

      </main>

    );

  }

  if (!interviewReport) {

    return (

      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-950 text-white">

        <h2 className="text-3xl font-bold">

          Report not found

        </h2>

        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-xl bg-blue-600 px-6 py-3 hover:bg-blue-700"
        >

          Back to Dashboard

        </button>

      </main>

    );

  }

  return (

    <main className="min-h-screen bg-zinc-950 text-white">

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-10">

        <InterviewHero report={interviewReport} />

        <SummaryCard report={interviewReport} />

        <StrengthsWeaknesses report={interviewReport} />

        <PrioritySkills report={interviewReport} />

        <SkillGapCard report={interviewReport} />

        <TechnicalQuestions report={interviewReport} />

        <BehaviorQuestions report={interviewReport} />

        <RoadmapTimeline report={interviewReport} />

        <Resources report={interviewReport} />
        <div className="flex justify-center py-10">

  <Button
    onClick={() =>
      downloadResumePdf(interviewReport._id)
    }
  >
    <Download className="mr-2 h-4 w-4" />

    Download Tailored Resume

  </Button>

</div>

      </div>

    </main>

  );

};

export default Interview;