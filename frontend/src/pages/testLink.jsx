import React, { useState } from "react";
import SideBar from "../components/SideBar";
import mockApi from "../services/mockApi";

const TestLink = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [expires, setExpires] = useState("7days");
  const [generated, setGenerated] = useState(null);

  const onGenerate = (e) => {
    e.preventDefault();
    const days = expires === "1day" ? 1 : 7;
    const res = mockApi.createLink({ candidateName: name, candidateEmail: email, jobRole, expiresInDays: days });
    if (res.ok) {
      const url = `${window.location.origin}/take-test?token=${res.link.token}`;
      setGenerated(url);
    }
  };

  return (
    <div className="flex bg-gray-100 h-full">
      <SideBar />

      <main className="flex-1 p-6">
        <h2 className="text-[20px] font-semibold font-heading">Generate Test Link</h2>
        <div className="mt-2 bg-white p-6 rounded-2xl shadow-md ">
          <form className="space-y-6" onSubmit={onGenerate}>
            <div className="flex gap-12 px-4 items-center">
              <div>
                <label htmlFor="candidateName" className="block text-sm font-medium text-gray-700">Candidate Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" id="candidateName" className="mt-2 block w-[542px] p-2 border border-gray-300 rounded-2xl placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., Jane Doe" required />
              </div>

              <div>
                <label htmlFor="candidateEmail" className="block text-sm font-medium text-gray-700">Candidate Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" id="candidateEmail" className="mt-2 block w-[542px] p-2 border border-gray-300 rounded-2xl placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., jane.doe@example.com" required />
              </div>
            </div>

            <div className="flex gap-12 px-4 items-center">
              <div className="relative w-[542px]">
                <label htmlFor="jobRole" className="block text-sm font-medium text-gray-700">Job Role</label>
                <select value={jobRole} onChange={(e) => setJobRole(e.target.value)} id="jobRole" className="mt-2 block w-full p-2 border border-gray-300 rounded-2xl placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none" defaultValue="">
                  <option value="" disabled>Select Job Role</option>
                  <option value="sales">Sales</option>
                  <option value="mechanic">Mechanic</option>
                  <option value="accounts">Accounts</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-3 top-6 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>

              <div className="relative w-[542px]">
                <label htmlFor="expires" className="block text-sm font-medium text-gray-700">Expires</label>
                <select value={expires} onChange={(e) => setExpires(e.target.value)} id="expires" className="mt-2 block w-full p-2 pr-10 border border-gray-300 rounded-2xl placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none" required>
                  <option value="1day">1 Day</option>
                  <option value="7days">7 Days</option>
                </select>
                <div className="pointer-events-none  absolute inset-y-0 right-3 top-6 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div className="flex justify-end px-4">
                <button type="submit" className="rounded-2xl text-white bg-blue-600 px-4 py-2 hover:bg-blue-700">Generate Link</button>
            </div>

          </form>

         {generated && (
           <div className="px-4 mt-4">
             <h2 className="text-sm text-gray-700 font-medium">Generated Link</h2>
             <div className="mt-2 p-2 border border-gray-300 rounded-2xl flex justify-between items-center">
               <p id="generatedLink" className="p-2 break-all">{generated}</p>
               <button onClick={() => navigator.clipboard.writeText(generated)} className="text-sm font-medium text-black bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg">Copy</button>
             </div>
           </div>
         )}

        </div>
      </main>
    </div>
  );
};

export default TestLink;
