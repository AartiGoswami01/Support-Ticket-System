import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useRole } from "../context/RoleContext";

function TicketDetails() {
    const { role } = useRole();
    const navigate = useNavigate();
    const { id } = useParams();
    console.log("PARAM ID =", id);
    const [ticket, setTicket] = useState(null);
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    `http://localhost:8000/api/tickets/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                setTicket(data.ticket);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchTicket();
    }, [id]);

    const handleSend = async () => {
        if (!newMessage.trim()) return;

        try {
            const token = localStorage.getItem("token");

            console.log("URL id =", id);
            console.log("ticket =", ticket);
            const response = await fetch(
                `http://localhost:8000/api/tickets/${id}/messages`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        text: newMessage,
                    }),
                }
            );

            const data = await response.json();
            console.log(data);

            setTicket(data.ticket);
            setNewMessage("");

        } catch (error) {
            console.log(error);
        }
    };

    const handleResolve = async () => {
        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:8000/api/tickets/${id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        status: "Resolved",
                    }),
                }
            );

            const data = await response.json();

            setTicket(data.ticket);

        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this ticket?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await fetch(
                `http://localhost:8000/api/tickets/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            navigate("/dashboard");

        } catch (error) {
            console.log(error);
        }
    };

    const handleStatusChange = async (value) => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:8000/api/tickets/${id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        status: value,
                    }),
                }
            );

            const data = await response.json();

            setTicket(data.ticket);

        } catch (error) {
            console.log(error);
        }
    };

    const handleCategoryChange = async (value) => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:8000/api/tickets/${id}/category`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        category: value,
                    }),
                }
            );

            const data = await response.json();

            setTicket(data.ticket);

        } catch (error) {
            console.log(error);
        }
    };

    if (loading) {
        return (
            <div className="flex">
                <Sidebar />
                <div className="flex-1">
                    <Navbar />
                    <div className="p-10 text-center text-gray-500">
                        Loading...
                    </div>
                </div>
            </div>
        );
    }

    if (!ticket) {
        return (
            <div className="flex">
                <Sidebar />
                <div className="flex-1">
                    <Navbar />
                    <div className="p-10 text-center text-gray-500">
                        Ticket not found.
                    </div>
                </div>
            </div>
        );
    }
    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />

                <main className="flex-1 overflow-auto p-6">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="inline-flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700 mb-6"
                    >
                        ← Back to Dashboard
                    </button>

                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <p className="text-sm text-gray-500">
                                Ticket #{ticket.ticketNumber}
                            </p>

                            <h1 className="text-3xl font-bold text-gray-900 mt-1">
                                {ticket.title}
                            </h1>

                            <p className="text-gray-500 mt-2">
                                {ticket.description}
                            </p>
                        </div>

                        <span
                            className={`px-4 py-2 rounded-lg text-sm font-medium
                ${ticket.status === "Open"
                                    ? "bg-red-100 text-red-600"
                                    : ticket.status === "In Progress"
                                        ? "bg-yellow-100 text-yellow-700"
                                        : "bg-green-100 text-green-600"
                                }
              `}
                        >
                            {ticket.status}
                        </span>
                    </div>

                    <div className="grid grid-cols-12 gap-6">

                        {/* LEFT */}
                        <div className="col-span-4 space-y-4">

                            {/* Ticket Info */}
                            <div className="bg-white rounded-2xl border p-6 shadow-sm">
                                <h2 className="text-lg font-semibold text-gray-900 mb-5">
                                    Ticket Information
                                </h2>

                                <div className="space-y-4">

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Ticket ID
                                        </span>
                                        <span className="font-medium">
                                            #{ticket.ticketNumber}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Category
                                        </span>
                                        <span className="font-medium">
                                            {ticket.category}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Priority
                                        </span>

                                        <span
                                            className={`px-2 py-1 rounded-lg text-xs font-medium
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
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Status
                                        </span>

                                        <span
                                            className={`px-2 py-1 rounded-lg text-xs font-medium
                        ${ticket.status === "Open"
                                                    ? "bg-red-100 text-red-600"
                                                    : ticket.status === "In Progress"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-green-100 text-green-600"
                                                }
                      `}
                                        >
                                            {ticket.status}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Date Created
                                        </span>

                                        <span className="font-medium">
                                            {new Date(ticket.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>

                                </div>
                            </div>

                            {/* Admin Actions */}
                            {role === "admin" && (
                                <div className="bg-white rounded-2xl border p-6 shadow-sm">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-5">
                                        Actions (Admin)
                                    </h3>

                                    <div className="space-y-4">

                                        <div>
                                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                                Status
                                            </label>

                                            <select
                                                value={ticket.status}
                                                onChange={(e) =>
                                                    handleStatusChange(e.target.value)
                                                }
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3"
                                            >
                                                <option>Open</option>
                                                <option>In Progress</option>
                                                <option>Resolved</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                                Category
                                            </label>

                                            <select
                                                value={ticket.category}
                                                onChange={(e) =>
                                                    handleCategoryChange(e.target.value)
                                                }
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3"
                                            >
                                                <option>Hardware</option>
                                                <option>Software</option>
                                                <option>Billing</option>
                                                <option>Network</option>
                                                <option>Other</option>
                                            </select>
                                        </div>

                                    </div>
                                </div>
                            )}

                            {/* User Actions */}
                            {role === "customer" && (
                                <div className="bg-white rounded-2xl border p-6 shadow-sm">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-5">
                                        Actions (Customer)
                                    </h3>

                                    <div className="flex flex-col gap-3">

                                        <button
                                            onClick={handleDelete}
                                            className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-medium"
                                        >
                                            Delete Ticket
                                        </button>

                                    </div>
                                </div>
                            )}

                        </div>

                        {/* RIGHT */}
                        <div className="col-span-8 bg-white rounded-2xl border shadow-sm flex flex-col h-[700px]">

                            <div className="p-5 border-b">
                                <h3 className="text-xl font-semibold text-gray-900">
                                    Conversation
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    {(ticket.messages || []).length} messages
                                </p>
                            </div>

                            <div className="flex-1 overflow-y-auto p-5 space-y-4">

                                {ticket.messages?.length > 0 ? (
                                    ticket.messages.map((msg, index) => (
                                        <div
                                            key={index}
                                            className={`flex ${msg.sender === "customer"
                                                ? "justify-end"
                                                : "justify-start"
                                                }`}
                                        >
                                            <div
                                                className={`max-w-md rounded-2xl p-4 shadow-sm ${msg.sender === "customer"
                                                    ? "bg-blue-50"
                                                    : "bg-gray-100"
                                                    }`}
                                            >
                                                <p>{msg.text}</p>

                                                <div className="mt-3 text-xs text-gray-500">
                                                    <p className="font-medium">
                                                        {msg.sender === "customer"
                                                            ? "You"
                                                            : "Support Agent"}
                                                    </p>

                                                    <p>
                                                        {new Date(msg.timestamp).toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="h-full flex items-center justify-center text-gray-400">
                                        No messages yet. Start the conversation.
                                    </div>
                                )}

                            </div>

                            <div className="border-t p-4 flex gap-3">
                                <textarea
                                    value={newMessage}
                                    onChange={(e) =>
                                        setNewMessage(e.target.value)
                                    }
                                    placeholder="Type your message..."
                                    rows="2"
                                    className="flex-1 border border-gray-300 rounded-xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />

                                <button
                                    onClick={handleSend}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-xl font-medium"
                                >
                                    Send
                                </button>
                            </div>

                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default TicketDetails;