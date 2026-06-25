import { FaTachometerAlt, FaTicketAlt, FaPlus, FaChartLine, FaCog, FaQuestionCircle, FaSignOutAlt, FaHeadset } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Sidebar() {

  const location = useLocation();
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login");
  };

  return (
    <div className="w-[260px] min-h-screen bg-white border-r border-gray-200 flex flex-col justify-between">

      {/* Top Section */}
      <div>

        {/* Logo */}
        <div className="px-6 pt-8 pb-6">
          <div className="flex items-center gap-3">
            <FaHeadset className="text-3xl text-indigo-600" />

            <h1 className="text-2xl font-bold">
              Support
              <span className="text-indigo-600">Flow</span>
            </h1>
          </div>
        </div>

        {/* Menu */}
        <div className="px-4 flex flex-col gap-2">

          <button
            onClick={() => navigate("/dashboard")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl ${location.pathname === "/dashboard"
              ? "bg-indigo-50 text-indigo-600 font-medium"
              : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            <FaTachometerAlt />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl ${location.pathname.startsWith("/ticket/")
                ? "bg-indigo-50 text-indigo-600 font-medium"
                : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            <FaTicketAlt />
            <span>Tickets</span>
          </button>

          <button
            onClick={() => navigate("/create-ticket")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl ${location.pathname === "/create-ticket"
              ? "bg-indigo-50 text-indigo-600 font-medium"
              : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            <FaPlus />
            <span>Create Ticket</span>
          </button>

          {role === "admin" && (
            <button
              onClick={() => navigate("/analytics")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl ${location.pathname === "/analytics"
                ? "bg-indigo-50 text-indigo-600 font-medium"
                : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              <FaChartLine />
              <span>Analytics</span>
            </button>
          )}

          <button
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100"
          >
            <FaCog />
            <span>Settings</span>
          </button>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 p-5 flex flex-col gap-5">

        <button className="flex items-center gap-3 text-gray-700 hover:text-red-500 transition cursor-pointer">
          <FaQuestionCircle />
          <span>Help</span>
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-gray-700 hover:text-red-500 transition cursor-pointer"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>

      </div>
    </div>
  );
}

export default Sidebar;