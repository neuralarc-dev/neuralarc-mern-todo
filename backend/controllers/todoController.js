const { validationResult } = require("express-validator");
const Todo = require("../models/Todo");

const getTodos = async (req, res) => {
  try {
    const filter = { user: req.user._id };

    if (req.query.completed !== undefined) {
      filter.completed = req.query.completed === "true";
    }
    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: todos.length, todos });
  } catch (error) {
    console.error("GetTodos Error:", error);
    res.status(500).json({ success: false, message: "Server error fetching todos" });
  }
};

const createTodo = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }

  const { title, description, priority } = req.body;

  try {
    const todo = await Todo.create({
      title,
      description: description || "",
      priority: priority || "medium",
      user: req.user._id,
    });

    res.status(201).json({ success: true, message: "Todo created successfully! ✅", todo });
  } catch (error) {
    console.error("CreateTodo Error:", error);
    res.status(500).json({ success: false, message: "Server error creating todo" });
  }
};

const updateTodo = async (req, res) => {
  try {
    let todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found or you don't have permission to edit it",
      });
    }

    todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json({ success: true, message: "Todo updated successfully!", todo });
  } catch (error) {
    console.error("UpdateTodo Error:", error);
    res.status(500).json({ success: false, message: "Server error updating todo" });
  }
};

const toggleTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });

    if (!todo) {
      return res.status(404).json({ success: false, message: "Todo not found" });
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.json({
      success: true,
      message: todo.completed ? "Todo marked as complete! 🎉" : "Todo marked as incomplete",
      todo,
    });
  } catch (error) {
    console.error("ToggleTodo Error:", error);
    res.status(500).json({ success: false, message: "Server error toggling todo" });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found or you don't have permission to delete it",
      });
    }

    res.json({ success: true, message: "Todo deleted successfully", deletedId: req.params.id });
  } catch (error) {
    console.error("DeleteTodo Error:", error);
    res.status(500).json({ success: false, message: "Server error deleting todo" });
  }
};

module.exports = { getTodos, createTodo, updateTodo, toggleTodo, deleteTodo };