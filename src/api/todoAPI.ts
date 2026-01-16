const API_URL = "http://localhost:3001/api/todos";

export const searchTodos = async (search: string = "") => {
  const response = await fetch(`${API_URL}?search=${search}`);
  if (!response.ok) throw new Error("Gagal mengambil data");
  return await response.json();
};

export const addTodo = async (title: string) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error("Gagal menambah todo");
  return await response.json();
};

export const toggleTodo = async (id: string) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
  });
  if (!response.ok) throw new Error("Gagal update status");
  return await response.json();
};
