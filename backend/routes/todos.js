const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const { getTodos, createTodo, updateTodo, toggleTodo, deleteTodo } = require("../controllers/todoController");
const protect = require("../middleware/auth");

const todoValidation = [
  body("title").trim().notEmpty().withMessage("Todo title is required")
    .isLength({ max: 200 }).withMessage("Title cannot exceed 200 characters"),
  body("priority").optional()
    .isIn(["low", "medium", "high"]).withMessage("Priority must be low, medium, or high"),
];

router.get("/", protect, getTodos);
router.post("/", protect, todoValidation, createTodo);
router.put("/:id", protect, updateTodo);
router.patch("/:id/toggle", protect, toggleTodo);
router.delete("/:id", protect, deleteTodo);

module.exports = router;