import React from 'react'

const SideBar = () => {
  return (
    <aside className="w-64 bg-white p-6 shadow-md">
        <ul className="flex flex-col gap-8 p-0 m-0 font-medium font-sans">
          <li className="relative ">
            <a href="/companyDashboard" className="flex items-center">
              <span className="pl-5">Dashboard</span>
              <img
                src="src/assets/dashboard.svg"
                alt="dashboard logo"
                draggable="false"
                className="absolute top-1"
              />
            </a>
          </li>

          <li className="relative">
            <a href="/testLink" className="flex items-center">
              <span className="pl-5">Tests Links</span>
              <img
                src="src/assets/test.svg"
                alt="tests logo"
                draggable="false"
                className="absolute top-1"
              />
            </a>
          </li>
          <li className="relative">
            <a href="/candidateResult" className="flex items-center">
              <span className="pl-5">Settings</span>
              <img
                src="src/assets/settings.svg"
                alt="settings logo"
                draggable="false"
                className="absolute top-1"
              />
            </a>
          </li>
        </ul>
      </aside>

  );
};

export default SideBar