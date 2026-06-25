const express = require("express");
const router = express.Router();

const {
  getTickets,
  createTicket,
  getTicketById,
  updateTicketStatus,
  addMessage,
  deleteTicket,
  updateCategory,
} = require("../controllers/ticketController");

const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getTickets);

router.post("/", protect, createTicket);

router.get("/:id", protect, getTicketById);

router.patch("/:id/status", protect, updateTicketStatus);

router.post("/:id/messages", protect, addMessage);

router.delete("/:id", protect, deleteTicket);

router.patch("/:id/category", protect, updateCategory);

module.exports = router;