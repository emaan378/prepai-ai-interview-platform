"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const difficultyStyles = {
	Easy: "bg-gray-100 text-gray-700",
	Medium: "bg-gray-200 text-gray-800",
	Hard: "bg-gray-900 text-white",
};

export default function QuestionDetailClient({ question }) {
	const [showAnswer, setShowAnswer] = useState(false);
	const [isSaved, setIsSaved] = useState(false);
	const [isMounted, setIsMounted] = useState(false);

	// Sync with localStorage
	useEffect(() => {
		setIsMounted(true);
		const saved = JSON.parse(
			localStorage.getItem("prepai_saved_questions") || "[]",
		);
		setIsSaved(saved.includes(question.id));
	}, [question.id]);

	const toggleSave = () => {
		const saved = JSON.parse(
			localStorage.getItem("prepai_saved_questions") || "[]",
		);
		let updatedSaved;

		if (saved.includes(question.id)) {
			updatedSaved = saved.filter((id) => id !== question.id);
			setIsSaved(false);
			toast("Removed from saved questions", { icon: "🗑️" });
		} else {
			updatedSaved = [...saved, question.id];
			setIsSaved(true);
			toast.success("Question saved to your library!");
		}

		localStorage.setItem(
			"prepai_saved_questions",
			JSON.stringify(updatedSaved),
		);
	};

	return (
		<main className="min-h-screen bg-gray-50">
			<div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
				{/* Breadcrumb */}
				<Link
					href="/questions"
					className="text-sm font-medium text-gray-500 transition hover:text-gray-900"
				>
					← Back to Question Library
				</Link>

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
						<Link
							href="/practice"
							className="rounded-lg bg-gray-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-700"
						>
							Practice This Question
						</Link>

						{isMounted && (
							<button type="button"
								onClick={toggleSave}
								className={`rounded-lg border px-5 py-3 text-sm font-semibold transition ${
									isSaved
										? "border-yellow-400 bg-yellow-50 text-yellow-700 hover:bg-yellow-100"
										: "border-gray-300 text-gray-900 hover:bg-gray-100"
								}`}
							>
								{isSaved ? "★ Saved to Library" : "☆ Save Question"}
							</button>
						)}
					</div>
				</section>

				{/* Interactive Answer Section */}
				<section className="mt-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
					<div className="flex items-center justify-between gap-3">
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

						<button type="button"
							onClick={() => setShowAnswer(!showAnswer)}
							className="text-sm font-semibold text-gray-600 hover:text-gray-900 underline"
						>
							{showAnswer ? "Hide Answer" : "Reveal Answer"}
						</button>
					</div>

					{showAnswer ? (
						<div className="mt-6">
							<p className="text-base leading-8 text-gray-700">
								{question.answer}
							</p>

							<div className="mt-8 border-t border-gray-100 pt-6">
								<h3 className="text-sm font-bold text-gray-900 mb-4">
									💡 Interview Tips
								</h3>
								<div className="space-y-3">
									{question.tips.map((tip, index) => (
										<div key={index} className="flex gap-3 items-start">
											<span className="text-green-600 mt-0.5">✓</span>
											<p className="text-sm text-gray-600">{tip}</p>
										</div>
									))}
								</div>
							</div>
						</div>
					) : (
						<div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 py-12">
							<p className="text-gray-500 mb-4 text-center px-4">
								Think about your answer first before revealing the suggestion.
							</p>
							<button type="button"
								onClick={() => setShowAnswer(true)}
								className="rounded-lg bg-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-300"
							>
								Reveal Answer
							</button>
						</div>
					)}
				</section>
			</div>
		</main>
	);
}
