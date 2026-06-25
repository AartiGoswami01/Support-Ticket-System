import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import UserDashboard from "./pages/UserDashboard";
import CreateTicket from "./pages/CreateTicket";
import TicketDetails from "./pages/TicketDetails";
import Analytics from "./pages/Analytics";
import Login from "./pages/Login";
import Register from "./pages/Register"
import { useEffect } from "react";

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/create-ticket" element={<CreateTicket />} />
        <Route path="/ticket/:id" element={<TicketDetails />} />
        <Route
          path="/analytics"
          element={
            localStorage.getItem("role") === "admin"
              ? <Analytics />
              : <Navigate to="/analytics" />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
}

export default App;