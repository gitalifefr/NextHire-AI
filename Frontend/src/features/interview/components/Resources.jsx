import {
  BookOpen,
  ExternalLink,
} from "lucide-react";

const Resources = ({ report }) => {

  return (

    <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <h2 className="mb-8 text-2xl font-bold">

        Recommended Resources

      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        {report.recommendedResources.map((resource) => (

          <div
            key={resource.title}
            className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6"
          >

            <BookOpen
              className="mb-5 text-blue-500"
            />

            <h3 className="text-xl font-semibold">

              {resource.title}

            </h3>

            <p className="mt-3 text-zinc-400">

              {resource.reason}

            </p>

            {resource.url && (

              <a
                href={resource.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
              >

                Open Resource

                <ExternalLink size={18} />

              </a>

            )}

          </div>

        ))}

      </div>

    </section>

  );

};

export default Resources;