import logo from "../assets/logo.svg";
const Navbar = () => (
  <nav className="w-full bg-blue-700 text-white p-4 flex items-center">
    <img src={logo} alt="Logo" className="w-6 h-7" />
    <a className="text-lg font-bold font-outfit italic mx-1" href="/companyDashboard">TalentLens</a>
  </nav>
);

export default Navbar;
