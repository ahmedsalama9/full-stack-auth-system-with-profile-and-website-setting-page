import { Link } from "react-router-dom";

function Welcom() {
  return (
    <div className="min-h-screen bg-[#061E29] flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-5xl font-bold text-white mb-4">
        Authentication system
      </h1>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/login" className="bg-white text-blue-600 cursor-pointer font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-50 transition">
          Login
        </Link>
      </div>
    </div>
  );
}

export default Welcom;
