import { useState, useEffect, useCallback } from "react";
import api from "../utils/api";

const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams(filters).toString();
      const url = params ? `/todos?${params}` : "/todos";
      const { data } = await api.get(url);
      setTodos(data.todos);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const createTodo = async (todoData) => {
    const { data } = await api.post("/todos", todoData);
    setTodos((prev) => [data.todo, ...prev]);
    return data;
  };

  const updateTodo = async (id, updates) => {
    const { data } = await api.put(`/todos/${id}`, updates);
    setTodos((prev) => prev.map((todo) => (todo._id === id ? data.todo : todo)));
    return data;
  };

  const toggleTodo = async (id) => {
    setTodos((prev) =>
      prev.map((todo) => todo._id === id ? { ...todo, completed: !todo.completed } : todo)
    );
    try {
      const { data } = await api.patch(`/todos/${id}/toggle`);
      setTodos((prev) => prev.map((todo) => (todo._id === id ? data.todo : todo)));
      return data;
    } catch (err) {
      setTodos((prev) =>
        prev.map((todo) => todo._id === id ? { ...todo, completed: !todo.completed } : todo)
      );
      throw err;
    }
  };

  const deleteTodo = async (id) => {
    setTodos((prev) => prev.filter((todo) => todo._id !== id));
    try {
      await api.delete(`/todos/${id}`);
    } catch {
      fetchTodos();
      throw new Error("Delete failed");
    }
  };

  const stats = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    pending: todos.filter((t) => !t.completed).length,
    high: todos.filter((t) => t.priority === "high" && !t.completed).length,
  };

  return { todos, loading, error, fetchTodos, createTodo, updateTodo, toggleTodo, deleteTodo, stats };
};

export default useTodos;