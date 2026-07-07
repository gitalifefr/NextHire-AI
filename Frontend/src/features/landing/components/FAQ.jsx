import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is NextHire free to use?",
    a: "Yes. You can start using NextHire for free and practice AI-generated interview questions.",
  },
  {
    q: "Which AI model powers NextHire?",
    a: "NextHire uses Google's Gemini AI to generate interview questions and resume insights.",
  },
  {
    q: "Can I upload any resume?",
    a: "Yes. Upload your resume in PDF format and receive AI-powered analysis.",
  },
  {
    q: "Does NextHire improve ATS score?",
    a: "It highlights missing keywords and suggests improvements to make your resume more ATS-friendly.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section 
    id="faq"className="bg-zinc-900 py-28">
      <div className="mx-auto max-w-4xl px-6">

        <div className="text-center">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-blue-400">
            FAQ
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => (

            <div
              key={faq.q}
              className="rounded-2xl border border-zinc-800 bg-zinc-950"
            >

              <button
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between p-6 text-left"
              >

                <span className="text-lg font-semibold text-white">
                  {faq.q}
                </span>

                <ChevronDown
                  className={`transition ${
                    open === index ? "rotate-180" : ""
                  }`}
                />

              </button>

              {open === index && (

                <p className="px-6 pb-6 text-zinc-400">
                  {faq.a}
                </p>

              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default FAQ;