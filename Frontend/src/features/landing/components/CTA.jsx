import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import Button from "../../../components/ui/Button";

const CTA = () => {
  return (
    <section className="py-28 bg-zinc-950">

      <div className="mx-auto max-w-6xl px-6">

        <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 p-16 text-center">

          <h2 className="text-5xl font-bold text-white">
            Ready to land your dream job?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
            Join thousands of students using AI to improve resumes,
            prepare interviews and get hired faster.
          </p>

          <div className="mt-10">

            <Link to="/register">

              <Button>
                Get Started
                <ArrowRight  size={18} />
              </Button>

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTA;