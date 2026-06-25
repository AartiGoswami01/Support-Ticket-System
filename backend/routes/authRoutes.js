const express = require("express");

const router = express.Router();

const {
  register,
  login,
  me,
} = require("../controllers/authController");

const {
  protect,
} = require("../middleware/authMiddleware");

router.get("/test", (req, res) => {
  console.log("TEST ROUTE HIT");
  res.send("AUTH WORKING");
});

router.post("/register", register);

router.post("/login", login);

router.get("/me", protect, me);

module.exports = router;