import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import mockApi from "../services/mockApi";

const CompanyDashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const candidatesPerPage = 5;

  useEffect(() => {
    const subs = mockApi.getSubmissions();
    setCandidates(subs);
  }, []);

  // Pagination logic
  const totalPages = Math.ceil(candidates.length / candidatesPerPage);
  const paginatedCandidates = candidates.slice(
    (currentPage - 1) * candidatesPerPage,
    currentPage * candidatesPerPage
  );

  return (
    <div className="flex min-h-full">
      <SideBar />

      <main className="flex-1 p-6 bg-gray-100">
        {/* Overview */}
        <h2 className="text-[20px] font-heading font-semibold">Overview</h2>
        <div className="flex justify-between items-center">
          <div className="bg-white p-4 font-sans flex flex-col gap-2 w-60  rounded-2xl shadow-lg">
            <p className="text-gray-400 text-sm">Total Candidates</p>
            <p className="font-semibold text-2xl">247</p>
            <p className="text-gray-400 text-sm">All Time</p>
          </div>
          <div className="bg-white p-4 font-sans flex flex-col gap-2 w-60  rounded-2xl shadow-lg">
            <p className="text-gray-400 text-sm">Test Conducted</p>
            <p className="font-semibold text-2xl">612</p>
            <p className="text-gray-400 text-sm">Aptitude + Behaviour</p>
          </div>
          <div className="bg-white p-4 font-sans flex flex-col gap-2 w-60  rounded-2xl shadow-lg">
            <p className="text-gray-400 text-sm">Pending Test</p>
            <p className="font-semibold text-2xl">37</p>
            <p className="text-gray-400 text-sm">Awaiting Completion</p>
          </div>
          <div className="bg-white p-4 font-sans flex flex-col gap-2 w-60  rounded-2xl shadow-lg">
            <p className="text-gray-400 text-sm">Completed Test</p>
            <p className="font-semibold text-2xl">575</p>
            <p className="text-gray-400 text-sm">Last 12 month</p>
          </div>
        </div>

        {/* Candidates Search */}
        <h2 className="text-[20px] font-heading font-semibold mt-8">
          Candidates
        </h2>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex justify-between items-center">
            <div className="flex items-center mb-4">
              {/* Search Filter */}
              <div className="flex flex-col items-start">
                <label htmlFor="search" className="text-sm font-medium mb-1">
                  Search:
                </label>
                <div className="relative flex items-center">
                  <input
                    id="search"
                    type="text"
                    placeholder="Search candidates by name or email"
                    className="w-[320px] pl-8 pr-2 py-2 border border-gray-300 rounded-2xl placeholder:text-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <img
                    src="src/assets/search.svg"
                    alt="Search"
                    draggable="false"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div className="flex flex-col items-start ml-5">
                <label htmlFor="status" className="text-sm font-medium mb-1">
                  Status:
                </label>
                <div className="relative flex items-center">
                  <select
                    id="status"
                    className="block w-60 pl-8 p-2 pr-10 border border-gray-300 rounded-2xl placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                    defaultValue=""
                  >
                    <option value="All">All</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                  </select>
                  <img
                    src="./src/assets/status.svg"
                    alt="Status Icon"
                    className="pointer-events-none absolute left-3 top-1/2 transform -translate-y-1/2"
                  />
                </div>
              </div>

              {/* Date Filter */}
              <div className="flex flex-col items-start ml-5">
                <label htmlFor="dateRange" className="text-sm font-medium mb-1">
                  Date:
                </label>
                <div className="relative flex items-center">
                  <select
                    id="dateRange"
                    className="block w-60 pl-8 p-2 pr-10 border border-gray-300 rounded-2xl placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                    defaultValue=""
                  >
                    <option value="all">All Time</option>
                    <option value="7days">Last 7 Days</option>
                    <option value="30days">Last 30 Days</option>
                  </select>
                  <img
                    src="src/assets/date.svg"
                    alt="Date Icon"
                    className="pointer-events-none absolute left-3 top-1/2 transform -translate-y-1/2"
                  />
                </div>
              </div>
            </div>
            <div className="relative">
              <button className="pl-8 pr-4 py-2 border border-gray-300 rounded-2xl text-white text-sm shadow-sm bg-[#2F56F4] hover:bg-blue-600 cursor-pointer">
                Export CSV
              </button>
              <img
                src="src/assets/download.svg"
                alt="download logo"
                draggable="false"
                className="absolute left-3 top-2.5"
              />
            </div>
          </div>

          {/* Candidates List */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-300">
            <table className=" w-full table-auto border-collapse">
              <thead className="bg-light-bluish text-base font-semibold">
                <tr>
                  <th className="p-3 text-left border border-gray-300">
                    Candidate Name
                  </th>
                  <th className="p-3 text-left border border-gray-300">
                    Email
                  </th>
                  <th className="p-3 text-left border border-gray-300">
                    Status
                  </th>
                  <th className="p-3 text-left border border-gray-300">
                    Score
                  </th>
                  <th className="p-3 text-left border border-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {paginatedCandidates.map((candidate, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="py-4 px-3 border border-gray-300">
                      {candidate.name}
                    </td>
                    <td className="py-4 px-3 border border-gray-300">
                      {candidate.email}
                    </td>
                    <td className="py-4 px-3 border border-gray-300">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-xs font-medium
                        ${
                          candidate.status === "Completed" ? "bg-[#10B981]" : ""
                        }
                        ${candidate.status === "Pending" ? "bg-[#F97316]" : ""}
                      `}
                      >
                        {candidate.status}
                      </span>
                    </td>
                    <td className="py-4 px-3 font-semibold border border-gray-300">
                      {candidate.score}
                    </td>
                    <td className="py-4 px-3 border border-gray-300">
                      <a
                        href={`/candidateDetails/${candidate.id}`}
                        className="rounded-md inline-block px-2 py-1 text-white"
                      >
                        <button className="bg-blue-100 text-blue-800 rounded-lg px-4 py-2 font-semibold shadow-sm border border-blue-200 transition-all duration-150 hover:bg-blue-200 hover:text-blue-900">
                          View Details
                        </button>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-6">
              <nav className="inline-flex -space-x-px shadow-lg rounded-xl bg-white px-4 py-2">
                {/* Prev Arrow */}
                <button
                  className={`px-3 py-2 rounded-l-xl border font-semibold text-base transition-all duration-150 mr-1
                    ${
                      currentPage === 1
                        ? "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed"
                        : "bg-white text-blue-600 border-blue-300 hover:bg-blue-100"
                    }
                  `}
                  onClick={() =>
                    currentPage > 1 && setCurrentPage(currentPage - 1)
                  }
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                >
                  <span className="inline-block align-middle">&#8592;</span>
                </button>
                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    className={`px-2 py-1 mx-1 rounded-full border font-semibold text-sm transition-all duration-150
                      ${
                        currentPage === i + 1
                          ? "bg-blue-600 text-white border-blue-600 shadow-md"
                          : "bg-white text-blue-600 border-blue-300 hover:bg-blue-100"
                      }
                    `}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                {/* Next Arrow */}
                <button
                  className={`px-3 py-2 rounded-r-xl border font-semibold text-base transition-all duration-150 ml-1
                    ${
                      currentPage === totalPages
                        ? "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed"
                        : "bg-white text-blue-600 border-blue-300 hover:bg-blue-100"
                    }
                  `}
                  onClick={() =>
                    currentPage < totalPages && setCurrentPage(currentPage + 1)
                  }
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                >
                  <span className="inline-block align-middle">&#8594;</span>
                </button>
              </nav>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CompanyDashboard;
