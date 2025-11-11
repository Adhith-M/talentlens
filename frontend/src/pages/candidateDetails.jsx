import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import mockApi from "../services/mockApi";

// Local question set to render full question/option text in details (frontend-only)
const QUESTIONS = [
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

const formatTime = (ts) => (ts ? new Date(ts).toLocaleString() : "-");

const ageFromDob = (dob) => {
  if (!dob) return "-";
  const birth = new Date(dob);
  if (isNaN(birth)) return "-";
  const diff = Date.now() - birth.getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
};

const CandidateDetails = () => {
  const { id } = useParams();
  const [submission, setSubmission] = useState(null);
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (!id) return;
    const s = mockApi.getSubmissionById(id);
    setSubmission(s);
    if (s && s.sessionId) {
      const sess = mockApi.getSession(s.sessionId);
      setSession(sess);
    }
    if (s && s.token) {
      const link = mockApi.getLink(s.token);
      setSubmission((prev) => ({
        ...prev,
        jobRole: link?.link?.jobRole || "N/A",
      }));
    }
  }, [id]);

  if (!submission) return <div className="p-6">Submission not found</div>;

  return (
    <div className="flex items-center justify-center p-6 bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-6xl w-full mx-auto">
        <div className="flex items-center gap-6">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
            {submission.name ? submission.name.charAt(0).toUpperCase() : "T"}
          </div>

          <div className="flex-1">
            <h3 className="text-2xl font-semibold">{submission.name}</h3>
            <p className="text-sm text-gray-600">{submission.email}</p>
            <div className="mt-3 flex items-center gap-4">
              <div className="px-3 py-1 rounded-full bg-green-50 text-green-800 font-semibold">
                Score: {submission.score}%
              </div>
              <div className="text-sm text-gray-500">
                Status: {submission.status}
              </div>
              <div className="text-sm text-gray-500">
                Age: {ageFromDob(submission.dob)}
              </div>
              {submission.experiences && (
                <div className="text-sm text-gray-500">
                  Experience: {submission.experiences}
                </div>
              )}
              <div className="text-sm text-gray-500">
                Job Role: {submission.jobRole || "N/A"}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center min-w-[120px]">
            <div className="text-sm text-gray-500">Started</div>
            <div className="font-medium">
              {session?.startedAt ? formatTime(session.startedAt) : "-"}
            </div>
            <div className="text-sm text-gray-500 mt-2">Submitted</div>
            <div className="font-medium">
              {formatTime(submission.submittedAt)}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h4 className="font-semibold mb-4">Answers & Review</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {submission.answers.map((a, idx) => {
              const q = QUESTIONS.find((qq) => qq.id === a.qid);
              const correctIndex = q ? q.correctIndex : null;
              const selectedIndex = q
                ? q.options.findIndex((opt) => opt === a.answer)
                : -1;

              return (
                <div
                  key={idx}
                  className="p-5 border-2 border-blue-200 rounded-xl shadow-sm h-full flex flex-col justify-between transition-all duration-150 hover:shadow-lg bg-white"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm text-gray-600 mb-2">
                        Question {a.qid}
                      </div>
                      <div className="font-medium mb-3">
                        {q ? q.question : "Question text not available"}
                      </div>

                      <div className="space-y-2">
                        {q?.options.map((opt, oi) => {
                          const isCorrect = oi === correctIndex;
                          const isSelected = oi === selectedIndex;

                          let base =
                            "p-3 rounded-lg border-2 flex items-center gap-3 min-h-[44px] transition-all duration-150 hover:border-blue-400 hover:shadow-sm";
                          if (isCorrect)
                            base += " bg-green-50 border-green-400";
                          else if (isSelected)
                            base += " bg-red-50 border-red-400";
                          else base += " border-gray-300 bg-gray-50";

                          return (
                            <div key={oi} className={base}>
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  isCorrect
                                    ? "border-green-600"
                                    : isSelected
                                    ? "border-red-600"
                                    : "border-gray-300"
                                }`}
                              >
                                {isCorrect ? (
                                  <svg
                                    className="h-3 w-3 text-green-600"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                  >
                                    <path d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" />
                                  </svg>
                                ) : isSelected ? (
                                  <svg
                                    className="h-3 w-3 text-red-600"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                  >
                                    <path d="M10 8.586l4.95-4.95 1.414 1.414L11.414 10l4.95 4.95-1.414 1.414L10 11.414l-4.95 4.95-1.414-1.414L8.586 10 3.636 5.05 5.05 3.636 10 8.586z" />
                                  </svg>
                                ) : null}
                              </div>
                              <div
                                className={`${
                                  isCorrect
                                    ? "text-green-800"
                                    : isSelected
                                    ? "text-red-800"
                                    : "text-gray-800"
                                }`}
                              >
                                {opt}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="text-sm">
                      <div
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          a.correct
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {a.correct ? "Correct" : "Wrong"}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDetails;
