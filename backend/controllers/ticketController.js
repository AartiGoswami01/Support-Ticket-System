const Ticket = require("../models/Ticket");

const getTickets = async (req, res) => {
  try {
    let filter = {};

    // Admin sees all tickets
    if (req.user.role !== "admin") {
      filter.createdBy = req.user.userId;
    }

    // Filter by status
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const tickets = await Ticket.find(filter)
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json({ tickets });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

const createTicket = async (req, res) => {
  try {
    const { title, category, priority, description } = req.body;

    if (!title || !category || !priority || !description) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    if (title.length < 5) {
      return res.status(400).json({
        error: "Title must be at least 5 characters",
      });
    }

    if (description.length < 20) {
      return res.status(400).json({
        error: "Description must be at least 20 characters",
      });
    }

    // Find latest ticket
    const lastTicket = await Ticket.findOne().sort({
      createdAt: -1,
    });

    let nextNumber = 1;

    if (lastTicket) {
      nextNumber =
        parseInt(lastTicket.ticketNumber.split("-")[1]) + 1;
    }

    const ticketNumber = `TKT-${String(nextNumber).padStart(3, "0")}`;

    const ticket = await Ticket.create({
      ticketNumber,
      title,
      category,
      priority,
      description,
      status: "Open",
      createdBy: req.user.userId,
    });

    res.status(201).json({
      ticket,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!ticket) {
      return res.status(404).json({
        error: "Ticket not found",
      });
    }

    // Only owner or admin can view
    if (
      req.user.role !== "admin" &&
      ticket.createdBy._id.toString() !== req.user.userId
    ) {
      return res.status(403).json({
        error: "Forbidden",
      });
    }

    res.json({
      ticket,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

const updateTicketStatus = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        error: "Only admin can update ticket status",
      });
    }

    const { status } = req.body;

    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        error: "Ticket not found",
      });
    }

    ticket.status = status;

    if (status === "Resolved") {
      ticket.resolvedAt = new Date();
    }

    await ticket.save();

    res.json({
      message: "Ticket status updated successfully",
      ticket,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

const addMessage = async (req, res) => {
  try {
    const { text } = req.body;

    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        error: "Ticket not found",
      });
    }

    ticket.messages.push({
      sender: req.user.role,
      text,
      timestamp: new Date(),
    });

    await ticket.save();

    res.json({
      message: "Message added successfully",
      ticket,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

const deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        error: "Ticket not found",
      });
    }

    // Only owner or admin can delete
    if (
      req.user.role !== "admin" &&
      ticket.createdBy.toString() !== req.user.userId
    ) {
      return res.status(403).json({
        error: "Forbidden",
      });
    }

    await Ticket.findByIdAndDelete(req.params.id);

    res.json({
      message: "Ticket deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        error: "Only admin can update category",
      });
    }

    const { category } = req.body;

    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        error: "Ticket not found",
      });
    }

    ticket.category = category;

    await ticket.save();

    res.json({
      message: "Category updated successfully",
      ticket,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

module.exports = {
  getTickets,
  createTicket,
  getTicketById,
  updateTicketStatus,
  addMessage,
  deleteTicket,
  updateCategory,
};