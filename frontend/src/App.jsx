import { Routes, Route, useNavigate } from "react-router-dom";
import CompanyDashboard from "./pages/companyDashboard";
import CompanyLogin from "./components/CompanyLogin";
import Navbar from "./components/Navbar";
import TestLink from "./pages/testLink";
import CandidateResult from "./pages/candidateResult";
import CandidateForm from "./pages/candidateForm";
import CandidateTest from "./pages/candidateTest";
import CandidateDetails from "./pages/candidateDetails";

const App = () => {
  return (
    <div className="flex flex-col h-screen">
      <Navbar />

      <main className="h-full">
        <Routes>
          <Route path="/" element={<CompanyLogin />} />
          <Route path="/companyDashboard" element={<CompanyDashboard />} />
          <Route path="/candidateResult" element={<CandidateResult />} />
          <Route path="/testLink" element={<TestLink />} />
          <Route path="/take-test" element={<CandidateForm />} />
          <Route path="/candidateTest" element={<CandidateTest />} />
          <Route path="/candidateDetails/:id" element={<CandidateDetails />} />
        </Routes>
      </main>
    </div>
    // <div className="h-screen flex flex-col">
    //   <Navbar />
    //   <main className="h-full bg-gray-900">
    //     <div className="flex bg-red-500">
    //       <div className="flex-1">RED</div>
    //     </div>
    //   </main>
    // </div>
  );
};

export default App;
