import React, { useState } from "react";

interface TodoInputProps {
  onAddTodo: (title: string) => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAddTodo }) => {
  const [newTitle, setNewTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTodo(newTitle);
    setNewTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input type="text" placeholder="Tambah tugas baru..." value={newTitle} onChange={(e) => setNewTitle(e.target.value)} style={{ padding: "8px", width: "70%" }} />
      <button type="submit" style={{ padding: "8px 16px", marginLeft: "5px" }}>
        Add
      </button>
    </form>
  );
};

export default TodoInput;
