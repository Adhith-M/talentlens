import { useNavigate } from "react-router-dom";

const CompanyLogin = () => {
    const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normally you'd validate the login here
    navigate("/companyDashboard"); // redirect without reload
  };
  return (
     <div className="flex items-center justify-center bg-gray-100 h-full">
        <div className="flex flex-col items-center justify-center max-w-md w-full px-4 py-8 rounded-lg shadow-md bg-white">
            <div className="text-center">
                <h1 className="sm:text-3xl text-4xl font-heading font-bold mt-6">Welcome Back to TalentLens!</h1>
                <p className="text-sm px-8 py-2 text-gray-600 mt-2">Please enter your credentials to access the company dashboard.</p>
            </div>
            <form onSubmit={handleSubmit} className="w-full px-12 py-6">
                <label htmlFor="email" className="block font-medium text-sm text-black mb-2">Email</label>
                <input 
                    type="email"
                    placeholder="john.doe@example.com"
                    id="email"
                    className="w-full p-2 appearance-none border border-gray-300 rounded-md placeholder:text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
                    required
                />

                <label htmlFor="password" className="block font-medium text-sm mb-2 text-black">Password</label>
                <input 
                    type="password"
                    id="password"
                    className="w-full p-2 appearance-none border border-gray-300 rounded-md placeholder:text-xs focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    required
                />
                
                <button 
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors mt-8"
                >
                   Login
                </button>
            </form>

            <a href="/forgot-password" className="text-sm text-blue-500 transform transition-all duration-200 hover:scale-105 mt-4">Forgot password?</a>
        </div>
     </div>
  )
}

export default CompanyLogin;