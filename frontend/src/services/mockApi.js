// Simple frontend-only mock API using localStorage to persist links and submissions
const STORAGE_KEYS = {
  LINKS: "tl_links",
  SESSIONS: "tl_sessions",
  SUBMISSIONS: "tl_submissions",
};

function read(key) {
  const v = localStorage.getItem(key);
  return v ? JSON.parse(v) : [];
}

function write(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function ensure() {
  if (!localStorage.getItem(STORAGE_KEYS.LINKS)) write(STORAGE_KEYS.LINKS, []);
  if (!localStorage.getItem(STORAGE_KEYS.SESSIONS)) write(STORAGE_KEYS.SESSIONS, []);
  if (!localStorage.getItem(STORAGE_KEYS.SUBMISSIONS)) write(STORAGE_KEYS.SUBMISSIONS, []);
}

function genToken() {
  return Math.random().toString(36).slice(2, 9);
}

export function createLink({ candidateName, candidateEmail, jobRole, expiresInDays = 7 }) {
  ensure();
  const links = read(STORAGE_KEYS.LINKS);
  const submissions = read(STORAGE_KEYS.SUBMISSIONS);
  const token = genToken();
  const expiresAt = Date.now() + expiresInDays * 24 * 60 * 60 * 1000;
  const link = { token, candidateName, candidateEmail, jobRole, expiresAt, createdAt: Date.now() };
  links.push(link);
  write(STORAGE_KEYS.LINKS, links);
  // Add candidate to submissions with status Pending
  const sub = {
    id: genToken(),
    sessionId: null,
    token,
    name: candidateName,
    email: candidateEmail,
    answers: [],
    score: 0,
    status: "Pending",
    submittedAt: null,
  };
  submissions.push(sub);
  write(STORAGE_KEYS.SUBMISSIONS, submissions);
  return { ok: true, link };
}

export function getLink(token) {
  ensure();
  const links = read(STORAGE_KEYS.LINKS);
  const l = links.find((x) => x.token === token);
  if (!l) return { ok: false, error: "Not found" };
  if (Date.now() > l.expiresAt) return { ok: false, error: "Expired" };
  return { ok: true, link: l };
}

export function startSession(token, { name, email }) {
  ensure();
  const links = read(STORAGE_KEYS.LINKS);
  const link = links.find((x) => x.token === token);
  if (!link) return { ok: false, error: "Invalid token" };
  if (Date.now() > link.expiresAt) return { ok: false, error: "Link expired" };

  // create a session to tie candidate -> link
  const sessions = read(STORAGE_KEYS.SESSIONS);
  const sessionId = genToken();
  const session = {
    sessionId,
    token,
    name,
    email,
    startedAt: Date.now(),
  };
  sessions.push(session);
  write(STORAGE_KEYS.SESSIONS, sessions);
  return { ok: true, session };
}

export function submitTest(sessionId, { answers = [] }) {
  ensure();
  const sessions = read(STORAGE_KEYS.SESSIONS);
  const session = sessions.find((s) => s.sessionId === sessionId);
  if (!session) return { ok: false, error: "Invalid session" };

  // naive scoring: each answer that has answer.correct === true counts
  const score = Math.round((answers.filter((a) => a.correct).length / Math.max(1, answers.length)) * 100);

  const submissions = read(STORAGE_KEYS.SUBMISSIONS);
  // Find the pending submission for this token/email
  let sub = submissions.find(
    (s) => s.token === session.token && s.email === session.email && s.status === "Pending"
  );
  if (sub) {
    sub.sessionId = sessionId;
    sub.answers = answers;
    sub.score = score;
    sub.status = "Completed";
    sub.submittedAt = Date.now();
    write(STORAGE_KEYS.SUBMISSIONS, submissions);
    return { ok: true, submission: sub };
  }
  // fallback: create new completed submission if not found
  const id = genToken();
  sub = {
    id,
    sessionId,
    token: session.token,
    name: session.name,
    email: session.email,
    answers,
    score,
    status: "Completed",
    submittedAt: Date.now(),
  };
  submissions.push(sub);
  write(STORAGE_KEYS.SUBMISSIONS, submissions);
  return { ok: true, submission: sub };
}

export function getSession(sessionId) {
  ensure();
  const sessions = read(STORAGE_KEYS.SESSIONS);
  return sessions.find((s) => s.sessionId === sessionId) || null;
}

export function updatePendingSubmission(token, { name, email, experiences, dob }) {
  ensure();
  const submissions = read(STORAGE_KEYS.SUBMISSIONS);
  const sub = submissions.find((s) => s.token === token && s.status === "Pending");
  if (!sub) return { ok: false, error: "Pending submission not found" };
  sub.name = name || sub.name;
  sub.email = email || sub.email;
  sub.experiences = experiences || sub.experiences || "";
  sub.dob = dob || sub.dob || null;
  write(STORAGE_KEYS.SUBMISSIONS, submissions);
  return { ok: true, submission: sub };
}

export function getSubmissions() {
  ensure();
  return read(STORAGE_KEYS.SUBMISSIONS);
}

export function getSubmissionById(id) {
  ensure();
  const submissions = read(STORAGE_KEYS.SUBMISSIONS);
  return submissions.find((s) => s.id === id) || null;
}

export function resetMockData() {
  write(STORAGE_KEYS.LINKS, []);
  write(STORAGE_KEYS.SESSIONS, []);
  write(STORAGE_KEYS.SUBMISSIONS, []);
}

// initialize on module import
ensure();

export default {
  createLink,
  getLink,
  startSession,
  submitTest,
  getSession,
  updatePendingSubmission,
  getSubmissions,
  getSubmissionById,
  resetMockData,
};
