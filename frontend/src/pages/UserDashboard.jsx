import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaSearch } from "react-icons/fa";
import { useRole } from "../context/RoleContext";

function UserDashboard() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [tickets, setTickets] = useState([]);
    const { role } = useRole();

    const filteredTickets = tickets.filter((ticket) => {
        const matchesSearch =
            ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.category.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "All" ||
            ticket.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const [currentPage, setCurrentPage] = useState(1);
    const ticketsPerPage = 5;

    const indexOfLastTicket = currentPage * ticketsPerPage;
    const indexOfFirstTicket = indexOfLastTicket - ticketsPerPage;

    const currentTickets = filteredTickets.slice(
        indexOfFirstTicket,
        indexOfLastTicket
    );

    const totalPages = Math.max(
        1,
        Math.ceil(filteredTickets.length / ticketsPerPage)
    );

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    "http://localhost:8000/api/tickets",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                setTickets(data.tickets || []);
            }
            catch (error) {
                console.log(error);
            }
        };

        fetchTickets();
    }, []);

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />

                <main className="flex-1 p-4 overflow-auto">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-3">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                My Tickets
                            </h1>

                            <p className="text-gray-500 mt-2">
                                Manage and track your support requests.
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/create-ticket")}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-sm"
                        >
                            + Create New Ticket
                        </button>
                    </div>

                    {/* Table Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200">

                        {/* Search */}
                        <div className="p-3 border-b flex items-center gap-4 relative">
                            <FaSearch
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                placeholder="Search tickets..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-80 px-6 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <select
                                value={statusFilter}
                                onChange={(e) => {
                                    setStatusFilter(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="All">All Status</option>
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="text-left px-6 py-4 text-sm font-semibold text-gray-500">
                                            Ticket ID
                                        </th>

                                        {role === "admin" && (
                                            <th className="text-left px-6 py-4 text-sm font-semibold text-gray-500">
                                                Created By
                                            </th>
                                        )}

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-gray-500">
                                            Title
                                        </th>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-gray-500">
                                            Category
                                        </th>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-gray-500">
                                            Status
                                        </th>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-gray-500">
                                            Priority
                                        </th>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-gray-500">
                                            Date
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {currentTickets.map((ticket) => (
                                        <tr
                                            key={ticket._id}
                                            onClick={() => navigate(`/ticket/${ticket._id}`)}
                                            className="border-t hover:bg-gray-50 cursor-pointer transition"
                                        >

                                            <td className="px-6 py-5 font-medium text-indigo-600">
                                                #{ticket.ticketNumber}
                                            </td>

                                            {role === "admin" && (
                                                <td className="px-6 py-6">
                                                    {ticket.createdBy?.name}
                                                </td>
                                            )}

                                            <td className="px-6 py-5">
                                                {ticket.title}
                                            </td>

                                            <td className="px-6 py-5">
                                                {ticket.category}
                                            </td>

                                            <td className="px-6 py-5">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-medium
                        ${ticket.status === "Open"
                                                            ? "bg-red-100 text-red-600"
                                                            : ticket.status === "In Progress"
                                                                ? "bg-yellow-100 text-yellow-700"
                                                                : "bg-green-100 text-green-600"
                                                        }`}
                                                >
                                                    {ticket.status}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-medium
      ${ticket.priority === "High"
                                                            ? "bg-red-100 text-red-600"
                                                            : ticket.priority === "Medium"
                                                                ? "bg-yellow-100 text-yellow-700"
                                                                : "bg-green-100 text-green-600"
                                                        }
    `}
                                                >
                                                    {ticket.priority}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {new Date(ticket.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="flex justify-end gap-2 p-4">

                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 border rounded disabled:opacity-50"
                                >
                                    Prev
                                </button>

                                <span className="px-4 py-2 bg-indigo-600 text-white rounded">
                                    {currentPage}
                                </span>

                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 border rounded disabled:opacity-50"
                                >
                                    Next
                                </button>

                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default UserDashboard;