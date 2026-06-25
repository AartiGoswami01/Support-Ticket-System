import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaInfoCircle, FaPaperPlane, FaArrowLeft } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CreateTicket() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [priority, setPriority] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async () => {
        if (
            title.trim().length < 5 ||
            !category ||
            !priority ||
            description.trim().length < 20
        ) {
            if (title.trim().length < 5) {
                toast.error("Title must contain at least 5 characters.");
                return;
            }

            if (description.trim().length < 20) {
                toast.error("Description must contain at least 20 characters.");
                return;
            }
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:8000/api/tickets",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        title,
                        category,
                        priority,
                        description,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.error);
                return;
            }

            toast.success("Ticket Created Successfully!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1500);

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />

                <main className="flex-1 overflow-auto px-6 py-4">
                    <div className="w-full max-w-[640px] mx-auto mt-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">

                        {/* Header */}
                        <div className="px-8 py-5 border-b">
                            <p
                                onClick={() => navigate("/dashboard")}
                                className="text-indigo-600 font-medium cursor-pointer hover:text-indigo-700 mb-3 flex items-center gap-2"
                            >
                                <FaArrowLeft />
                                Back to Dashboard
                            </p>

                            <h1 className="text-4xl font-bold text-gray-900">
                                Create New Ticket
                            </h1>

                            <p className="text-gray-500 mt-1">
                                Please provide the details of your issue below and our support
                                team will assist you shortly.
                            </p>
                        </div>

                        {/* Form */}
                        <div className="px-8 py-5 space-y-4">

                            {/* Title */}
                            <div>
                                <label className="block font-medium text-gray-700 mb-2">
                                    Ticket Title <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    placeholder="Brief summary of the issue"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />

                                <p className="inline-flex items-center text-sm text-gray-500 mt-1">
                                    <FaInfoCircle className="text-blue-500 mr-2 shrink-0" />
                                    <span>Minimum 5 characters required.</span>
                                </p>
                            </div>

                            {/* Category + Priority */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block font-medium text-gray-700 mb-2">
                                        Category <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                                    >
                                        <option value="">Select category...</option>
                                        <option>Hardware</option>
                                        <option>Software</option>
                                        <option>Billing</option>
                                        <option>Network</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block font-medium text-gray-700 mb-2">
                                        Priority <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        value={priority}
                                        onChange={(e) => setPriority(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                                    >
                                        <option value="">Select priority...</option>
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                    </select>
                                </div>

                            </div>

                            {/* Description */}
                            <div>
                                <label className="block font-medium text-gray-700 mb-2">
                                    Description <span className="text-red-500">*</span>
                                </label>

                                <textarea
                                    rows="4"
                                    placeholder="Please provide as much detail as possible so we can resolve your issue quickly."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />

                                <p className="inline-flex items-center text-sm text-gray-500 mt-0">
                                    <FaInfoCircle className="text-blue-500 mr-2 shrink-0" />
                                    <span>Minimum 20 characters required.</span>
                                </p>
                            </div>

                            {/* Info */}
                            <div className="text-sm text-gray-500 -mt-3">
                                ℹ Markdown formatting is supported.
                            </div>

                            {/* Attachment */}
                            <button
                                type="button"
                                className="text-indigo-600 font-medium hover:text-indigo-700"
                            >
                                📎 Add Attachments
                            </button>

                        </div>

                        {/* Footer */}
                        <div className="border-t px-8 py-4 flex justify-end gap-3">

                            <button
                                onClick={() => navigate("/dashboard")}
                                className="px-5 py-2.5 border border-gray-300 rounded-xl hover:bg-gray-100 transition cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition flex items-center gap-2 cursor-pointer"
                            >
                                <FaPaperPlane />
                                Submit Ticket
                            </button>

                            <ToastContainer
                                position="top-right"
                                autoClose={3000}
                            />

                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default CreateTicket;