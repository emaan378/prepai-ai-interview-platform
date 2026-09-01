import QuestionLibrary from "../../components/QuestionLibrary";

const questions = [
  {
    id: 1,
    title: "What is the difference between let, const, and var in JavaScript?",
    category: "JavaScript",
    type: "Technical",
    difficulty: "Easy",
  },
  {
    id: 2,
    title: "What is the Virtual DOM in React and why is it useful?",
    category: "React",
    type: "Technical",
    difficulty: "Medium",
  },
  {
    id: 3,
    title: "Explain the difference between == and === in JavaScript.",
    category: "JavaScript",
    type: "Technical",
    difficulty: "Easy",
  },
  {
    id: 4,
    title: "How would you handle a difficult or challenging teammate?",
    category: "Behavioral",
    type: "HR",
    difficulty: "Medium",
  },
  {
    id: 5,
    title: "Tell me about yourself and your background.",
    category: "General",
    type: "HR",
    difficulty: "Easy",
  },
  {
    id: 6,
    title: "What is the difference between props and state in React?",
    category: "React",
    type: "Technical",
    difficulty: "Medium",
  },
];

export default function QuestionsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Header */}
        <section className="mb-8">
          <span className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Question Library
          </span>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">
            Interview Questions
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-7 text-gray-600">
            Explore technical and HR interview questions and prepare for your next opportunity.
          </p>
        </section>

        {/* Interactive Client Component */}
        <QuestionLibrary questions={questions} />

        {/* Bottom CTA */}
        <section className="mt-10 rounded-2xl bg-gray-900 p-8 text-white">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Ready to practice?</h2>
              <p className="mt-2 max-w-xl text-gray-300">
                Choose an interview track and start preparing with focused practice sessions.
              </p>
            </div>
            <a
              href="/practice"
              className="shrink-0 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
            >
              Start Practicing →
            </a>
          </div>
        </section>

      </div>
    </main>
  );
}