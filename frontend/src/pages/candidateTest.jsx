import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import mockApi from "../services/mockApi";
import QuestionCard from "../components/QuestionCard";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const sampleQuestions = [
  {
    id: 1,
    question: "What is 2 + 2?",
    options: ["3", "4", "5"],
    correctIndex: 1,
  },
  {
    id: 2,
    question: "Select the primary color.",
    options: ["Green", "Blue", "Purple"],
    correctIndex: 1,
  },
  {
    id: 3,
    question: "Which tool is commonly used for version control?",
    options: ["Jenkins", "Git", "Figma"],
    correctIndex: 1,
  },
  {
    id: 4,
    question: "Choose the best description of accessibility in web apps.",
    options: [
      "Making things look pretty",
      "Making apps usable by people with disabilities",
      "Optimizing for SEO",
    ],
    correctIndex: 1,
  },
  {
    id: 5,
    question: "Which of the following is NOT a JavaScript framework?",
    options: ["React", "Vue", "Laravel"],
    correctIndex: 2,
  },
];

const CandidateTest = () => {
  const navigate = useNavigate();
  const query = useQuery();
  const session = query.get("session");

  const [selected, setSelected] = useState({});
  const [error, setError] = useState("");
  const [current, setCurrent] = useState(0);
  const [startedAt, setStartedAt] = useState(null);

  useEffect(() => {
    if (!session) setError("Missing session. Open the test link from email.");
    setStartedAt(Date.now());
  }, [session]);

  const onSelect = (qid, idx) => {
    setSelected((s) => ({ ...s, [qid]: idx }));
  };

  const goNext = () =>
    setCurrent((c) => Math.min(sampleQuestions.length - 1, c + 1));
  const goPrev = () => setCurrent((c) => Math.max(0, c - 1));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!session) return setError("No session available");

    const payload = sampleQuestions.map((q) => ({
      qid: q.id,
      answer: q.options[selected[q.id]] || null,
      correct: selected[q.id] === q.correctIndex,
    }));

    const res = mockApi.submitTest(session, { answers: payload });
    if (!res.ok) return setError(res.error || "Submit failed");
    navigate(`/candidateResult?submission=${res.submission.id}`);
  };

  const answeredCount = sampleQuestions.filter(
    (q) => selected[q.id] !== undefined
  ).length;

  return (
    <div className="h-full flex items-start justify-center p-6 bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow w-full max-w-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Candidate Test</h2>
          <div className="text-sm text-gray-600">
            {new Date(startedAt || Date.now()).toLocaleString()}
          </div>
        </div>

        {error && <div className="text-red-600 mb-4">{error}</div>}

        <div className="mb-4">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500"
              style={{
                width: `${(answeredCount / sampleQuestions.length) * 100}%`,
              }}
            />
          </div>
          <div className="text-sm text-gray-600 mt-2">
            {answeredCount} of {sampleQuestions.length} answered
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <QuestionCard
              question={sampleQuestions[current].question}
              options={sampleQuestions[current].options}
              selectedIndex={selected[sampleQuestions[current].id]}
              onSelect={(idx) => onSelect(sampleQuestions[current].id, idx)}
            />
          </div>

          <div className="flex items-center justify-between mt-4">
            <div>
              <button
                type="button"
                onClick={goPrev}
                className={`px-3 py-2 rounded-md border mr-2 transition-all duration-150
                  ${
                    current === 0
                      ? "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed"
                      : "bg-white text-blue-600 border-blue-300 hover:bg-blue-100"
                  }
                `}
                disabled={current === 0}
              >
                Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                className={`px-3 py-2 rounded-md border transition-all duration-150
                  ${
                    current === sampleQuestions.length - 1
                      ? "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed"
                      : "bg-white text-blue-600 border-blue-300 hover:bg-blue-100"
                  }
                `}
                disabled={current === sampleQuestions.length - 1}
              >
                Next
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                Question {current + 1} / {sampleQuestions.length}
              </span>
              <button
                type="submit"
                className={`px-4 py-2 rounded-2xl transition-all duration-150
                  ${
                    answeredCount < sampleQuestions.length
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }
                `}
                disabled={answeredCount < sampleQuestions.length}
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CandidateTest;
