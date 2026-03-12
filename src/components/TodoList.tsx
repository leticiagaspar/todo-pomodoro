import type { Todo } from "../types/Todo";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function TodoList({
  todos,
  onToggle,
  onRemove,
}: Readonly<TodoListProps>) {
  const completedCount = todos.filter((todo) => todo.completed).length;
  return (
    <section className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Lista de tarefas</h2>

        {todos.length > 0 && (
          <span className="text-sm text-[var(--color-muted)]">
            {completedCount} de {todos.length} concluída(s)
          </span>
        )}
      </div>

      {todos.length === 0 ? (
        <p
          aria-live="polite"
          className="text-center py-12 border-2 border-dashed border-[var(--color-muted)] rounded-3xl text-[var(--color-muted)] text-sm"
        >
          Sua lista de tarefas está vazia.
        </p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onRemove={onRemove}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
