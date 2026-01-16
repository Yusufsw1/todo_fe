export interface ITodo {
  id: string;
  title: string;
  completed: boolean;
}

export interface TodoTableProps {
  todos: ITodo[];
  onToggleTodo: (id: string) => void;
}
