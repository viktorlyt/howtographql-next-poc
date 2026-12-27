"use client";

import { useState } from "react";

type QuizProps = {
  question: string;
  answers: string[];
  correctAnswer: number;
};

export function Quiz({ question, answers, correctAnswer }: QuizProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const solved = selected.includes(correctAnswer);

  return (
    <section className="not-prose my-12 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e10098]">
        Check your understanding
      </p>
      <h2 className="mt-3 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        {question}
      </h2>
      <div className="mt-5 grid gap-3">
        {answers.map((answer, index) => {
          const isSelected = selected.includes(index);
          const isCorrect = index === correctAnswer;
          const showCorrect = isSelected && isCorrect;
          const showIncorrect = isSelected && !isCorrect;

          return (
            <button
              key={answer}
              type="button"
              disabled={solved}
              onClick={() => {
                if (solved || selected.includes(index)) {
                  return;
                }

                setSelected((current) => [...current, index]);
              }}
              className={`rounded-lg border px-4 py-3 text-left text-sm transition ${
                showCorrect
                  ? "border-emerald-400 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100"
                  : showIncorrect
                    ? "border-zinc-200 bg-white text-zinc-400 line-through dark:border-zinc-800 dark:bg-zinc-950"
                    : "border-zinc-200 bg-white hover:border-pink-300 dark:border-zinc-700 dark:bg-zinc-950 dark:hover:border-pink-700"
              }`}
            >
              {answer}
            </button>
          );
        })}
      </div>
      {solved ? (
        <p className="mt-4 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          Correct. You can continue to the next lesson.
        </p>
      ) : selected.length > 0 ? (
        <p className="mt-4 text-sm text-zinc-500">Not quite. Try another answer.</p>
      ) : null}
    </section>
  );
}
