import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  Sparkles,
} from "lucide-react";

import Button from "../../../components/ui/Button";

const UploadCard = ({ onGenerate }) => {

  const resumeRef = useRef();

  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");

  const [fileName, setFileName] = useState("");

  const handleSubmit = () => {

    const resumeFile = resumeRef.current?.files?.[0];

    onGenerate({
      jobDescription,
      selfDescription,
      resumeFile,
    });

  };

  return (

    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <div className="mb-8">

        <h2 className="text-3xl font-bold">

          Generate Interview Plan

        </h2>

        <p className="mt-2 text-zinc-400">

          Upload your resume and paste the job description.

        </p>

      </div>

      <div className="grid gap-8 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <label className="mb-3 block font-medium">

            Job Description

          </label>

          <textarea
            rows={14}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 p-4 text-white outline-none focus:border-blue-500"
            placeholder="Paste the complete job description..."
          />

        </div>

        {/* RIGHT */}

        <div className="space-y-6">

          <div>

            <label className="mb-3 block font-medium">

              Resume

            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-700 bg-zinc-950 p-10 transition hover:border-blue-500">

              <UploadCloud
                className="text-blue-500"
                size={40}
              />

              <p className="mt-5 font-medium">

                Click to upload

              </p>

              <p className="mt-2 text-sm text-zinc-500">

                PDF or DOCX

              </p>

              {fileName && (

                <div className="mt-5 flex items-center gap-2 rounded-xl bg-zinc-800 px-4 py-2">

                  <FileText size={18} />

                  <span className="text-sm">

                    {fileName}

                  </span>

                </div>

              )}

              <input
                hidden
                ref={resumeRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {

                  const file = e.target.files[0];

                  if (file) {

                    setFileName(file.name);

                  }

                }}
              />

            </label>

          </div>

          <div>

            <label className="mb-3 block font-medium">

              About Yourself

            </label>

            <textarea
              rows={5}
              value={selfDescription}
              onChange={(e) => setSelfDescription(e.target.value)}
              className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 p-4 outline-none focus:border-blue-500"
              placeholder="Describe your skills and experience..."
            />

          </div>

          <Button
            className="w-full"
            onClick={handleSubmit}
          >

            <Sparkles size={18} />

            Generate AI Interview Plan

          </Button>

        </div>

      </div>

    </div>

  );

};

export default UploadCard;