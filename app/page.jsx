export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto flex max-w-7xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <span className="mb-4 rounded-full bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700">
          AI-Powered Interview Preparation
        </span>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Prepare smarter for your next interview.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
          PrepAI helps students and job seekers practice interviews,
          explore questions, track progress, and prepare with AI-powered
          guidance.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="/dashboard"
            className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
          >
            Go to Dashboard
          </a>

          <a
            href="/practice"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
          >
            Start Practicing
          </a>
        </div>
      </section>
    </main>
  );
}