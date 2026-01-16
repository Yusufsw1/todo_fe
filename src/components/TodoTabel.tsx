import React from "react";
import type { TodoTableProps } from "../interfaces/todo.interface";

const TodoTable: React.FC<TodoTableProps> = ({ todos, onToggleTodo }) => {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th style={{ border: "1px solid #ccc", padding: "8px" }}>Tugas</th>
          <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo) => (
          <tr key={todo.id}>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>{todo.title}</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              <input type="checkbox" checked={todo.completed} onChange={() => onToggleTodo(todo.id)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TodoTable;
