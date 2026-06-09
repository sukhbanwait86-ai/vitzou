/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "@/components/commerce/commerce.module.css";

type Question = {
  key: string;
  prompt: string;
  helper?: string;
  options: { value: string; label: string }[];
};

const QUESTIONS: Question[] = [
  {
    key: "daylight",
    prompt: "How often are you outdoors in daylight?",
    helper: "Vitamin D is mostly made through skin exposure to sunlight.",
    options: [
      { value: "rarely", label: "Rarely — mostly indoors" },
      { value: "sometimes", label: "A few times a week" },
      { value: "often", label: "Most days, weather permitting" },
    ],
  },
  {
    key: "current",
    prompt: "Do you take any vitamin D currently?",
    options: [
      { value: "none", label: "No, not at the moment" },
      { value: "tablets", label: "Yes — tablets or capsules" },
      { value: "spray", label: "Yes — a spray or drops" },
    ],
  },
  {
    key: "diet",
    prompt: "Are you vegan or vegetarian?",
    helper: "Our D3 is algae-derived, so it suits plant-based diets.",
    options: [
      { value: "vegan", label: "Vegan" },
      { value: "vegetarian", label: "Vegetarian" },
      { value: "omnivore", label: "Neither — I eat everything" },
    ],
  },
  {
    key: "goal",
    prompt: "What's your main goal?",
    options: [
      { value: "bones", label: "Bones & teeth" },
      { value: "immunity", label: "Everyday immunity" },
      { value: "energy", label: "Energy & mood" },
      { value: "general", label: "General wellbeing" },
    ],
  },
  {
    key: "meds",
    prompt: "Are you taking any blood-thinning medication?",
    helper: "Vitamin K2 can interact with anticoagulants, so we like to ask.",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
      { value: "unsure", label: "I'm not sure" },
    ],
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const q = QUESTIONS[step];
  const isLast = step === QUESTIONS.length - 1;
  const selected = answers[q.key];
  const progress = ((step + (selected ? 1 : 0)) / QUESTIONS.length) * 100;

  const choose = (value: string) => {
    setAnswers((prev) => ({ ...prev, [q.key]: value }));
  };

  const next = () => {
    if (!selected) return;
    if (isLast) {
      const params = new URLSearchParams(answers);
      router.push(`/quiz/result?${params.toString()}`);
      return;
    }
    setStep((s) => s + 1);
  };

  const back = () => setStep((s) => Math.max(0, s - 1));

  return (
    <section className="section">
      <div className="container">
        <div className={styles.quiz}>
          <div className={styles.pageHead}>
            <span className="eyebrow">The Vitzou protocol quiz</span>
            <h1 className="display-m">Let&apos;s find your fit</h1>
          </div>

          <div
            className={styles.quizBar}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            aria-label="Quiz progress"
          >
            <div
              className={styles.quizFill}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className={styles.quizMeta}>
            <span>
              Question {step + 1} / {QUESTIONS.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div key={q.key}>
            <div className={styles.quizQ}>
              <h2 className="display-m" style={{ marginBottom: 8 }}>
                {q.prompt}
              </h2>
              {q.helper && <p className="body-l">{q.helper}</p>}
            </div>

            <div
              className={styles.quizOptions}
              role="radiogroup"
              aria-label={q.prompt}
            >
              {q.options.map((opt) => {
                const active = selected === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => choose(opt.value)}
                    className={`${styles.quizOption} ${
                      active ? styles.quizOptionActive : ""
                    }`}
                  >
                    <span className={styles.radio} aria-hidden="true" />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.quizNav}>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={back}
              disabled={step === 0}
            >
              Back
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={next}
              disabled={!selected}
            >
              {isLast ? "See my recommendation" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
