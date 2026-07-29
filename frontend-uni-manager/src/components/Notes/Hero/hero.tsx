import { useState } from "react";
import Hero from "../../common/Hero";

type NoteHeroProps = {
  title: string;
  subtitle?: string;
  placeholder?: string;
  onAdd?: () => void;
  onSearch?: (value: string) => void;
};

export default function NoteHero({
  title,
  subtitle,
  placeholder = "Search notes...",
  onAdd,
  onSearch,
}: NoteHeroProps) {
  const [query, setQuery] = useState("");

  return (
    <Hero title={title} subtitle={subtitle}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(event) => {
            const next = event.target.value;
            setQuery(next);
            onSearch?.(next);
          }}
          placeholder={placeholder}
          className="w-full sm:w-72 px-3 py-2 rounded border border-gray-300"
        />
        <button
          type="button"
          onClick={onAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add note
        </button>
      </div>
    </Hero>
  );
}
