import { useState, useEffect } from "react";
import { addTodo, searchTodos, toggleTodo } from "./api/todoAPI";
import { type ITodo } from "./interfaces/todo.interface";
import TodoSearch from "./components/TodoSearch";
import TodoInput from "./components/TodoInput";
import TodoTable from "./components/TodoTabel";

function App() {
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [search, setSearch] = useState("");

  const loadTodos = async (search: string) => {
    const data = await searchTodos(search);
    setTodos(data);
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      loadTodos(search);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const handleAddTodo = async (title: string) => {
    await addTodo(title);
    loadTodos(search);
  };

  const handleToggleTodo = async (id: string) => {
    await toggleTodo(id);
    loadTodos(search);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Todo App ✨</h1>

      <div className="card">
        <TodoSearch onSearch={setSearch} />
        <TodoInput onAddTodo={handleAddTodo} />
        <TodoTable todos={todos} onToggleTodo={handleToggleTodo} />
      </div>
    </div>
  );
}

export default App;
