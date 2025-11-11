import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import mockApi from "../services/mockApi";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const CandidateForm = () => {
  const navigate = useNavigate();
  const query = useQuery();
  const token = query.get("token") || "";

  const [loading, setLoading] = useState(true);
  const [linkInfo, setLinkInfo] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [experiences, setExperiences] = useState("");
  const [dob, setDob] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setError("Missing token in URL");
      setLoading(false);
      return;
    }
    const res = mockApi.getLink(token);
    if (!res.ok) {
      setError(res.error || "Invalid token");
      setLoading(false);
      return;
    }
    setLinkInfo(res.link);
    // If link has candidate prefilled, prefill fields
    if (res.link.candidateName) setName(res.link.candidateName);
    if (res.link.candidateEmail) setEmail(res.link.candidateEmail);
    if (res.link.candidateExperiences)
      setExperiences(res.link.candidateExperiences);
    if (res.link.candidateDob) setDob(res.link.candidateDob);
    setLoading(false);
  }, [token]);

  const onStart = (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !dob || !experiences) {
      setError("Name, email, date of birth and experience are required");
      return;
    }
    // Update pending submission with additional details
    const upd = mockApi.updatePendingSubmission(token, {
      name,
      email,
      experiences,
      dob,
    });
    if (!upd.ok) {
      // continue anyway
      console.warn("Could not update pending submission", upd.error);
    }

    const res = mockApi.startSession(token, { name, email });
    if (!res.ok) return setError(res.error || "Could not start session");
    // navigate to test with sessionId
    navigate(`/candidateTest?session=${res.session.sessionId}`);
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (error)
    return (
      <div className="p-6 text-red-600">
        <h2>Unable to open test</h2>
        <p>{error}</p>
      </div>
    );

  return (
    <div className="h-full flex items-center justify-center p-6 bg-gray-100">
      <div className="bg-white rounded-2xl p-8 w-full max-w-2xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-semibold mb-4">Candidate Details</h2>
        <form onSubmit={onStart} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full p-3 border rounded-lg bg-gray-50"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full p-3 border rounded-lg bg-gray-50"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600">
                Date of birth
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="mt-1 w-full p-3 border rounded-lg bg-gray-50"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600">
                Years of experience
              </label>
              <input
                value={experiences}
                onChange={(e) => setExperiences(e.target.value)}
                className="mt-1 w-full p-3 border rounded-lg bg-gray-50"
                placeholder="e.g., 3 years"
                required
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-medium shadow-sm hover:bg-blue-700">
              Start Test
            </button>
          </div>
          {linkInfo && (
            <div className="text-sm text-gray-600">
              Job role: {linkInfo.jobRole || "N/A"}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default CandidateForm;
