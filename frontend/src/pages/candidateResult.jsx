import React, { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import mockApi from "../services/mockApi";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const CandidateResult = () => {
  const query = useQuery();
  const submissionId = query.get("submission");
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);

  useEffect(() => {
    if (!submissionId) return;
    const s = mockApi.getSubmissionById(submissionId);
    setSubmission(s);
  }, [submissionId]);

  if (!submission)
    return (
      <div className="p-6">
        <h2>Submission not found</h2>
      </div>
    );

  return (
    <div className="h-full bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <div className="mx-auto bg-green-100 rounded-full h-16 w-16 flex items-center justify-center mb-4">
          <svg
            className="h-8 w-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">Thank You!</h1>
        <p className="text-slate-600 mb-6">
          Your assessment has been submitted successfully.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-left mb-6">
          <h2 className="font-semibold text-slate-800 mb-3">
            Submission Details
          </h2>
          <div className="text-sm">
            <p className="text-slate-700 mb-1">
              <span className="font-medium">Name:</span> {submission.name}
            </p>
            <p className="text-slate-700 mb-1">
              <span className="font-medium">Email:</span> {submission.email}
            </p>
            <p className="text-slate-700">
              <span className="font-medium">Score:</span> {submission.score}%
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 mb-4">
          Our team will contact you soon with next steps. Thank you for
          completing the assessment.
        </p>

        <div className="mt-4">
          <Link to="/" className="text-sm text-blue-600">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CandidateResult;
