const questions = {
  1: {
    title: "What is the difference between let, const, and var in JavaScript?",
    category: "JavaScript",
    type: "Technical",
    difficulty: "Easy",
    topic: "JavaScript Fundamentals",
    answer:
      "let and const are block-scoped declarations introduced in modern JavaScript, while var is function-scoped. const cannot be reassigned after initialization, whereas let can be reassigned. In modern JavaScript, let and const are generally preferred over var.",
    tips: [
      "Explain the difference in scope.",
      "Mention reassignment and redeclaration.",
      "Give a small practical example if asked.",
    ],
  },

  2: {
    title: "What is the Virtual DOM in React and why is it useful?",
    category: "React",
    type: "Technical",
    difficulty: "Medium",
    topic: "React Fundamentals",
    answer:
      "The Virtual DOM is a lightweight representation of the UI maintained by React. When state or props change, React can compare the new representation with the previous one and determine which parts of the actual DOM need to be updated.",
    tips: [
      "Explain it as a representation of the real DOM.",
      "Mention React's reconciliation process.",
      "Focus on why efficient updates are useful.",
    ],
  },

  3: {
    title: "Explain the difference between == and === in JavaScript.",
    category: "JavaScript",
    type: "Technical",
    difficulty: "Easy",
    topic: "JavaScript Fundamentals",
    answer:
      "The == operator performs equality comparison with type coercion, while === checks both value and type without performing the same implicit conversion. In most situations, === is preferred because it makes comparisons more predictable.",
    tips: [
      "Mention type coercion.",
      "Explain strict equality.",
      "Give a simple example when appropriate.",
    ],
  },

  4: {
    title: "How would you handle a difficult or challenging teammate?",
    category: "Behavioral",
    type: "HR",
    difficulty: "Medium",
    topic: "Teamwork",
    answer:
      "A strong answer should show that you can remain professional, communicate clearly, understand the other person's perspective, and focus on solving the problem rather than making the situation personal.",
    tips: [
      "Use a real experience if possible.",
      "Focus on communication and collaboration.",
      "End with the positive outcome or lesson learned.",
    ],
  },

  5: {
    title: "Tell me about yourself and your background.",
    category: "General",
    type: "HR",
    difficulty: "Easy",
    topic: "Introduction",
    answer:
      "A good response should briefly introduce your current background, highlight relevant skills and experiences, and explain what you are currently working toward. Keep the answer focused on information relevant to the role.",
    tips: [
      "Keep your answer structured.",
      "Focus on relevant experience and skills.",
      "Connect your background to the role.",
    ],
  },

  6: {
    title: "What is the difference between props and state in React?",
    category: "React",
    type: "Technical",
    difficulty: "Medium",
    topic: "React Fundamentals",
    answer:
      "Props are values passed from a parent component to a child component, while state is data managed by a component that can change over time. Changes to state can cause a component to render again.",
    tips: [
      "Explain where each value comes from.",
      "Mention that props are passed into components.",
      "Explain that state represents changing component data.",
    ],
  },
};

const difficultyStyles = {
  Easy: "bg-gray-100 text-gray-700",
  Medium: "bg-gray-200 text-gray-800",
  Hard: "bg-gray-900 text-white",
};

export default async function QuestionDetailsPage({ params }) {
  const { id } = await params;
  const question = questions[id];

  if (!question) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 text-2xl">
            ?
          </div>

          <h1 className="mt-6 text-3xl font-bold text-gray-900">
            Question not found
          </h1>

          <p className="mt-3 text-gray-600">
            We couldn't find the interview question you're looking for.
          </p>

          <a
            href="/questions"
            className="mt-8 inline-block rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
          >
            ← Back to Questions
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <a
          href="/questions"
          className="text-sm font-medium text-gray-500 transition hover:text-gray-900"
        >
          ← Back to Question Library
        </a>

        {/* Question header */}
        <section className="mt-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
              {question.type}
            </span>

            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
              {question.category}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${difficultyStyles[question.difficulty]}`}
            >
              {question.difficulty}
            </span>
          </div>

          <p className="mt-6 text-sm font-medium text-gray-500">
            {question.topic}
          </p>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
            {question.title}
          </h1>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/practice"
              className="rounded-lg bg-gray-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-700"
            >
              Practice This Question
            </a>

            <button
              type="button"
              className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
            >
              Save Question
            </button>
          </div>
        </section>

        {/* Answer */}
        <section className="mt-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 text-sm font-bold text-white">
              A
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                Suggested Answer
              </p>

              <h2 className="text-xl font-bold text-gray-900">
                How to approach it
              </h2>
            </div>
          </div>

          <p className="mt-6 text-base leading-8 text-gray-700">
            {question.answer}
          </p>
        </section>

        {/* Interview tips */}
        <section className="mt-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              PrepAI Guidance
            </p>

            <h2 className="mt-1 text-2xl font-bold text-gray-900">
              Interview Tips
            </h2>
          </div>

          <div className="mt-6 space-y-4">
            {question.tips.map((tip, index) => (
              <div
                key={tip}
                className="flex gap-4 rounded-xl bg-gray-50 p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                  {index + 1}
                </span>

                <p className="text-sm leading-6 text-gray-700">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-6 rounded-3xl bg-gray-900 p-8 text-white sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-400">
            Keep preparing
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            Want to practice more questions?
          </h2>

          <p className="mt-3 max-w-2xl text-gray-300">
            Explore the question library or start an interview practice
            session to continue your preparation.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="/questions"
              className="rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
            >
              Browse Questions
            </a>

            <a
              href="/practice"
              className="rounded-lg border border-gray-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Start Practice
            </a>
          </div>
        </section>

      </div>
    </main>
  );
}