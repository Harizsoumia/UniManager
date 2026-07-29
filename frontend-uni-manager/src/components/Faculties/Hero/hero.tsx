import { useState } from "react";
import Hero from "../../common/Hero";

type FacultyHeroProps = {
  title: string;
  subtitle?: string;
  placeholder?: string;
  onAdd?: () => void;
  onSearch?: (value: string) => void;
};

export default function FacultyHero({
  title,
  subtitle,
  placeholder = "Search faculties...",
  onAdd,
  onSearch,
}: FacultyHeroProps) {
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
          + Add faculty
        </button>
      </div>
    </Hero>
  );
}
