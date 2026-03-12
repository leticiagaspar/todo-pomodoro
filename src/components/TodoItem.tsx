import type { Todo } from "../types/Todo";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function TodoItem({
  todo,
  onToggle,
  onRemove,
}: Readonly<TodoItemProps>) {
  const handleToggle = () => onToggle(todo.id);
  const handleRemove = () => onRemove(todo.id);

  return (
    <li className="flex items-center justify-between p-5 bg-[var(--color-surface)] border border-[var(--color-muted)] rounded-2xl">
      <div className="flex items-center gap-4">
        <button
          aria-pressed={todo.completed}
          aria-label="Marcar tarefa como concluída"
          onClick={handleToggle}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
            todo.completed
              ? "bg-[var(--color-primary)] border-[var(--color-primary)]"
              : "border-[var(--color-muted)]"
          }`}
        >
          {todo.completed && <div className="w-2 h-2 bg-white rounded-full" />}
        </button>

        <p
          className={`text-lg ${
            todo.completed
              ? "line-through text-[var(--color-muted)]"
              : "text-white"
          }`}
        >
          {todo.text}
        </p>
      </div>

      <button
        aria-label="Remover tarefa"
        onClick={handleRemove}
        className="text-xs text-[var(--color-muted)] hover:text-[var(--color-primary)]"
      >
        EXCLUIR
      </button>
    </li>
  );
}
