import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import { useEffect, useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
);

function Analytics() {

    const [tickets, setTickets] = useState([]);
    const [stats, setStats] = useState({
        totalTickets: 0,
        openTickets: 0,
        inProgressTickets: 0,
        resolvedTickets: 0,
        categoryStats: [],
        priorityStats: [],
    });

    const [currentPage, setCurrentPage] = useState(1);
    const ticketsPerPage = 5;

    const indexOfLastTicket = currentPage * ticketsPerPage;
    const indexOfFirstTicket = indexOfLastTicket - ticketsPerPage;

    const currentTickets = tickets.slice(
        indexOfFirstTicket,
        indexOfLastTicket
    );

    const totalPages = Math.max(
        1,
        Math.ceil(tickets.length / ticketsPerPage)
    );

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem("token");

                // Analytics data
                const response = await fetch(
                    "http://localhost:8000/api/admin/stats",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                console.log("Stats status:", response.status);

                const data = await response.json();

                console.log("Stats data:", data);

                if (response.ok) {
                    setStats({
                        totalTickets: data.totalTickets || 0,
                        openTickets: data.openTickets || 0,
                        inProgressTickets: data.inProgressTickets || 0,
                        resolvedTickets: data.resolvedTickets || 0,
                        categoryStats: data.categoryStats || [],
                        priorityStats: data.priorityStats || [],
                    });
                }

                // Tickets table
                const ticketResponse = await fetch(
                    "http://localhost:8000/api/tickets",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const ticketData = await ticketResponse.json();

                setTickets(ticketData.tickets || []);
            } catch (error) {
                console.log(error);
            }
        };

        fetchStats();
    }, []);

    const totalTickets = stats.totalTickets;

    const openTickets = stats.openTickets;

    const inProgressTickets = stats.inProgressTickets;

    const resolvedTickets = stats.resolvedTickets;

    const barData = {
        labels: stats.priorityStats.map(
            (item) => item._id
        ),

        datasets: [
            {
                label: "Tickets",

                data: stats.priorityStats.map(
                    (item) => item.count
                ),

                backgroundColor: [
                    "#ef4444",
                    "#f59e0b",
                    "#22c55e",
                ],
            },
        ],
    };

    const pieChartData = {
        labels: stats.categoryStats.map(
            (item) => item._id
        ),

        datasets: [
            {
                data: stats.categoryStats.map(
                    (item) => item.count
                ),

                backgroundColor: [
                    "#ef4444",
                    "#f59e0b",
                    "#22c55e",
                    "#6366f1",
                    "#14b8a6",
                ],
            },
        ],
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />

                <main className="flex-1 overflow-auto p-6">

                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-gray-900">
                            Analytics Dashboard
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Real-time support metrics and ticket insights.
                        </p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

                        <div className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-indigo-500">
                            <p className="text-gray-500 text-sm font-medium">
                                Total Tickets
                            </p>

                            <h2 className="text-4xl font-bold text-gray-900 mt-3">
                                {totalTickets}
                            </h2>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-red-500">
                            <p className="text-gray-500 text-sm font-medium">
                                Open Tickets
                            </p>

                            <h2 className="text-4xl font-bold text-red-600 mt-3">
                                {openTickets}
                            </h2>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-yellow-500">
                            <p className="text-gray-500 text-sm font-medium">
                                In Progress
                            </p>

                            <h2 className="text-4xl font-bold text-yellow-600 mt-3">
                                {inProgressTickets}
                            </h2>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-green-500">
                            <p className="text-gray-500 text-sm font-medium">
                                Resolved
                            </p>

                            <h2 className="text-4xl font-bold text-green-600 mt-3">
                                {resolvedTickets}
                            </h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

                        {/* Bar Chart */}
                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h2 className="text-xl font-semibold mb-4">
                                Weekly Ticket Activity
                            </h2>

                            <Bar data={barData} />
                        </div>

                        {/* Pie Chart */}
                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h2 className="text-xl font-semibold mb-4">
                                Ticket Status Distribution
                            </h2>

                            <Pie data={pieChartData} />
                        </div>

                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                        <div className="p-5 border-b">
                            <h2 className="text-xl font-semibold text-gray-800">
                                Global Ticket Queue
                            </h2>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">

                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="text-left px-6 py-4">Ticket ID</th>
                                        <th className="text-left px-6 py-4">Title</th>
                                        <th className="text-left px-6 py-4">Status</th>
                                        <th className="text-left px-6 py-4">Priority</th>
                                        <th className="text-left px-6 py-4">Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {currentTickets.map((ticket) => (
                                        <tr
                                            key={ticket._id}
                                            className="border-t hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 font-medium text-indigo-600">
                                                #{ticket.ticketNumber}
                                            </td>

                                            <td className="px-6 py-4">
                                                {ticket.title}
                                            </td>

                                            <td className="px-6 py-4">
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
                                                        }`}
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
                            <div className="flex justify-end gap-3 p-4">

                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 border rounded-lg disabled:opacity-50"
                                >
                                    Prev
                                </button>

                                <span className="px-4 py-2">
                                    {currentPage}
                                </span>

                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 border rounded-lg disabled:opacity-50"
                                >
                                    Next
                                </button>

                            </div>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    )
}

export default Analytics