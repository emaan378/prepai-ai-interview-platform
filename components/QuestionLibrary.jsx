"use client";
import toast from "react-hot-toast";

import { useState, useEffect } from "react";

const difficultyStyles = {
  Easy: "bg-gray-100 text-gray-700",
  Medium: "bg-gray-200 text-gray-800",
  Hard: "bg-gray-900 text-white",
};

export default function QuestionLibrary({ questions }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [difficultyFilter, setDifficultyFilter] = useState("All levels");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [savedQuestions, setSavedQuestions] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  // Load saved questions from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const saved = JSON.parse(localStorage.getItem("prepai_saved_questions") || "[]");
    setSavedQuestions(saved);
  }, []);

const toggleSave = (id) => {
  let updatedSaved;
  if (savedQuestions.includes(id)) {
    updatedSaved = savedQuestions.filter((qId) => qId !== id);
    toast("Removed from saved questions", { icon: "🗑️" }); // Add this
  } else {
    updatedSaved = [...savedQuestions, id];
    toast.success("Question saved to your library!"); // Add this
  }
  setSavedQuestions(updatedSaved);
  localStorage.setItem("prepai_saved_questions", JSON.stringify(updatedSaved));
};

  // Filter logic
  const filteredQuestions = questions.filter((q) => {
    const matchesSearch =
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "All categories" || q.category === categoryFilter;
    const matchesDifficulty =
      difficultyFilter === "All levels" || q.difficulty === difficultyFilter;
    const matchesSaved = !showSavedOnly || savedQuestions.includes(q.id);

    return matchesSearch && matchesCategory && matchesDifficulty && matchesSaved;
  });

  return (
    <>
      {/* Search and filters */}
      <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="flex-1">
            <label htmlFor="search" className="mb-2 block text-sm font-medium text-gray-700">
              Search questions
            </label>
            <input
              id="search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by question or topic..."
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
            />
          </div>

          <div className="md:w-48">
            <label htmlFor="category" className="mb-2 block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              id="category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-gray-900"
            >
              <option>All categories</option>
              <option>JavaScript</option>
              <option>React</option>
              <option>Behavioral</option>
              <option>General</option>
            </select>
          </div>

          <div className="md:w-40">
            <label htmlFor="difficulty" className="mb-2 block text-sm font-medium text-gray-700">
              Difficulty
            </label>
            <select
              id="difficulty"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-gray-900"
            >
              <option>All levels</option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
        </div>

        {/* Filter Toggles */}
        {isMounted && (
          <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-4">
            <button
              onClick={() => setShowSavedOnly(!showSavedOnly)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                showSavedOnly
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {showSavedOnly ? "Showing Saved Only" : "Show Saved Questions"}
            </button>
            {(searchQuery || categoryFilter !== "All categories" || difficultyFilter !== "All levels" || showSavedOnly) && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setCategoryFilter("All categories");
                  setDifficultyFilter("All levels");
                  setShowSavedOnly(false);
                }}
                className="text-sm font-medium text-gray-500 hover:text-gray-900"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </section>

      {/* Question count */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {showSavedOnly ? "Saved Questions" : "All Questions"}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {filteredQuestions.length} {filteredQuestions.length === 1 ? "question" : "questions"} available
          </p>
        </div>
      </div>

      {/* Questions List */}
      <section className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-gray-500 shadow-sm">
            No questions match your current filters.
          </div>
        ) : (
          filteredQuestions.map((question, index) => (
            <article
              key={question.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-sm font-bold text-gray-600">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                        {question.type}
                      </span>
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                        {question.category}
                      </span>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${difficultyStyles[question.difficulty]}`}>
                        {question.difficulty}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold leading-7 text-gray-900">
                      {question.title}
                    </h3>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {isMounted && (
                    <button
                      onClick={() => toggleSave(question.id)}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border transition ${
                        savedQuestions.includes(question.id)
                          ? "border-yellow-400 bg-yellow-50 text-yellow-600"
                          : "border-gray-300 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                      }`}
                      title={savedQuestions.includes(question.id) ? "Unsave" : "Save"}
                    >
                      ★
                    </button>
                  )}
                  <a
                    href={`/questions/${question.id}`}
                    className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
                  >
                    View Question →
                  </a>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </>
  );
}