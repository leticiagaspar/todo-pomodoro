import { useState } from "react";

type TodoInputProps = {
  onAdd: (text: string) => void;
};

export default function TodoInput({ onAdd }: Readonly<TodoInputProps>) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (!value.trim()) return;
    onAdd(value.trim());
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="flex gap-3 mb-10">
      <input
        className="flex-1 px-6 py-4 bg-[var(--color-surface)] border border-[var(--color-muted)] rounded-2xl outline-none focus:border-[var(--color-primary)]"
        placeholder="Digite aqui sua nova tarefa"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button
        aria-label="Adicionar tarefa"
        onClick={handleAdd}
        disabled={!value.trim()}
        className="px-8 py-4 bg-[var(--color-primary)] text-white rounded-2xl disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
      >
        adicionar
      </button>
    </div>
  );
}
