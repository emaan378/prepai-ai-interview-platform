import Link from "next/link";

const practiceOptions = [
  {
    title: "Technical Interview",
    description:
      "Practice questions covering programming, computer science, and technical concepts.",
    tag: "Technical",
    questions: "20 questions",
  },
  {
    title: "HR Interview",
    description:
      "Build confidence with common behavioral and HR interview questions.",
    tag: "Behavioral",
    questions: "15 questions",
  },
  {
    title: "Frontend Developer",
    description:
      "Prepare for frontend interviews with React, JavaScript, HTML, and CSS topics.",
    tag: "Frontend",
    questions: "25 questions",
  },
  {
    title: "Full Stack Developer",
    description:
      "Practice frontend, backend, APIs, databases, and full-stack concepts.",
    tag: "Full Stack",
    questions: "25 questions",
  },
];

export default function PracticePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <section className="mb-10">
          <span className="inline-flex rounded-full bg-gray-200 px-3 py-1 text-xs font-semibold text-gray-700">
            INTERVIEW PRACTICE
          </span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900">
            Practice for your next interview.
          </h1>

          <p className="mt-3 max-w-2xl text-lg leading-7 text-gray-600">
            Choose an interview type and start practicing. Build your
            confidence one question at a time.
          </p>
        </section>

        {/* Practice options */}
        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-gray-900">
              Choose your practice
            </h2>

            <p className="mt-1 text-gray-600">
              Select a track that matches your preparation goals.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {practiceOptions.map((option) => (
              <div
                key={option.title}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                    {option.tag}
                  </span>

                  <span className="text-sm text-gray-500">
                    {option.questions}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {option.title}
                </h3>

                <p className="mt-2 leading-6 text-gray-600">
                  {option.description}
                </p>

                <Link
                  href="/questions"
                  className="mt-6 inline-flex items-center rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
                >
                  Start practicing →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Practice information */}
        <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                How practice works
              </h2>

              <p className="mt-2 max-w-2xl leading-6 text-gray-600">
                Explore interview questions, think through your answer,
                and use your preparation progress to identify areas that
                need more attention.
              </p>
            </div>

            <Link
              href="/questions"
              className="shrink-0 rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
            >
              Browse questions
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}