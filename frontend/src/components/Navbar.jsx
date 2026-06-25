import { FaBell, FaBars } from "react-icons/fa";
import { toast } from "react-toastify";

function Navbar() {
  const loggedInRole = localStorage.getItem("role");
  return (
    <div className="h-24 bg-white border-b border-gray-200 flex items-center justify-between px-6">

      {/* Left */}
      <div className="flex items-center gap-5">
        <button className="w-12 h-12 rounded-xl border border-gray-200 flex items-center justify-center text-gray-700">
          <FaBars />
        </button>

        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard
        </h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-8">

        {/* Notification */}
        <div className="relative">
          <FaBell className="text-2xl text-gray-600 cursor-pointer" />
        </div>

        {/* Role Toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1">

          <button
            className={`px-5 py-2 rounded-lg ${loggedInRole === "customer"
              ? "bg-white shadow-sm text-indigo-600"
              : "text-gray-600"
              }`}
          >
            User
          </button>

          <button
            className={`px-5 py-2 rounded-lg ${loggedInRole === "admin"
                ? "bg-white shadow-sm text-indigo-600"
                : "text-gray-600"
              }`}
            onClick={() => {
              if (loggedInRole !== "admin") {
                toast.warning("Admin access required");
              }
            }}
          >
            Admin
          </button>

        </div>

      </div>
    </div>
  );
}

export default Navbar;