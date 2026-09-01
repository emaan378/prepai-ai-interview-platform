import Link from "next/link";

const mockStats = [
  { label: "Questions Practiced", value: "42", trend: "+12 this week" },
  { label: "Average Accuracy", value: "78%", trend: "+5% improvement" },
  { label: "Current Streak", value: "3 Days", trend: "Keep it up!" },
  { label: "Mock Interviews", value: "2", trend: "1 pending review" },
];

const categoryProgress = [
  { name: "JavaScript Fundamentals", percentage: 85, color: "bg-yellow-400" },
  { name: "React & Hooks", percentage: 60, color: "bg-blue-500" },
  { name: "Behavioral & HR", percentage: 90, color: "bg-purple-500" },
  { name: "System Design", percentage: 30, color: "bg-gray-800" },
];

const recentActivity = [
  {
    id: 1,
    title: "Technical Interview Practice",
    date: "Today, 10:30 AM",
    score: "85%",
    status: "Completed",
  },
  {
    id: 2,
    title: "HR Behavioral Track",
    date: "Yesterday, 2:15 PM",
    score: "92%",
    status: "Completed",
  },
  {
    id: 3,
    title: "Frontend Developer Track",
    date: "Aug 28, 2026",
    score: "In Progress",
    status: "Paused",
  },
];

export default function ProgressPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Header */}
        <section className="mb-10">
          <span className="inline-flex rounded-full bg-gray-200 px-3 py-1 text-xs font-semibold text-gray-700">
            PERFORMANCE METRICS
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900">
            Your Progress
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-7 text-gray-600">
            Track your interview readiness, identify areas for improvement, and review your past practice sessions.
          </p>
        </section>

        {/* High-level Stats */}
        <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mockStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="mt-2 text-sm text-green-600 font-medium">{stat.trend}</p>
            </div>
          ))}
        </section>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Skill Breakdown */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Skill Breakdown</h2>
            <p className="mt-1 text-sm text-gray-500 mb-8">
              Your proficiency across different interview topics.
            </p>

            <div className="space-y-6">
              {categoryProgress.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">{skill.name}</span>
                    <span className="text-sm font-medium text-gray-500">{skill.percentage}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Your latest mock interviews and practice sessions.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {recentActivity.map((session) => (
                <div
                  key={session.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4 sm:flex-row sm:items-center transition hover:bg-gray-100"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">{session.title}</h3>
                    <p className="text-sm text-gray-500">{session.date}</p>
                  </div>
                  <div className="flex items-center gap-4 sm:justify-end">
                    <span className="text-sm font-bold text-gray-900">
                      {session.score}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        session.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {session.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/practice"
              className="mt-6 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-center text-sm font-semibold text-gray-900 transition hover:bg-gray-50"
            >
              Start New Session
            </Link>
          </section>
        </div>

      </div>
    </main>
  );
}