const stats = [
  {
    label: "Practice Sessions",
    value: "12",
    description: "Sessions completed",
  },
  {
    label: "Questions Solved",
    value: "48",
    description: "Interview questions",
  },
  {
    label: "Progress",
    value: "72%",
    description: "Overall preparation",
  },
];

const recommendations = [
  {
    title: "Frontend Developer",
    description: "Practice React, JavaScript, and frontend fundamentals.",
    action: "Start practice",
  },
  {
    title: "Technical Questions",
    description: "Strengthen your problem-solving and technical concepts.",
    action: "Explore questions",
  },
  {
    title: "HR Interview",
    description: "Prepare confident answers for common HR questions.",
    action: "Practice HR",
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <section className="mb-10">
          <p className="mb-2 text-sm font-semibold text-gray-500">
            PREPAI DASHBOARD
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Good morning! 👋
          </h1>

          <p className="mt-3 max-w-2xl text-lg text-gray-600">
            Ready to prepare for your next interview? Continue where you
            left off or explore something new.
          </p>
        </section>

        {/* Stats */}
        <section className="grid gap-5 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-sm font-medium text-gray-500">
                {stat.label}
              </p>

              <p className="mt-3 text-3xl font-bold text-gray-900">
                {stat.value}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {stat.description}
              </p>
            </div>
          ))}
        </section>

        {/* Continue practicing */}
        <section className="mt-10">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Continue practicing
            </h2>

            <p className="mt-1 text-gray-600">
              Pick up your interview preparation where you left off.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <span className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                  Frontend Developer
                </span>

                <h3 className="mt-3 text-xl font-bold text-gray-900">
                  Frontend Interview Preparation
                </h3>

                <p className="mt-2 text-gray-600">
                  Continue practicing React, JavaScript, and frontend
                  interview questions.
                </p>
              </div>

              <a
                href="/practice"
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
              >
                Continue →
              </a>
            </div>

            {/* Progress bar */}
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-gray-600">
                  Preparation progress
                </span>

                <span className="font-semibold text-gray-900">
                  72%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-gray-900"
                  style={{ width: "72%" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Recommendations */}
        <section className="mt-10 pb-10">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Recommended for you
            </h2>

            <p className="mt-1 text-gray-600">
              Explore different ways to improve your interview readiness.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {recommendations.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 min-h-14 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                <a
                  href="/practice"
                  className="mt-5 inline-flex text-sm font-semibold text-gray-900 hover:underline"
                >
                  {item.action} →
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}