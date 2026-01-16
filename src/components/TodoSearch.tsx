import React, { useState } from "react";

interface TodoSearchProps {
  onSearch: (search: string) => void;
}

const TodoSearch: React.FC<TodoSearchProps> = ({ onSearch }) => {
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(search);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input type="text" placeholder="Cari tugas..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: "8px", width: "70%" }} />
      <button type="submit" style={{ padding: "8px 16px", marginLeft: "5px" }}>
        Search
      </button>
    </form>
  );
};

export default TodoSearch;
