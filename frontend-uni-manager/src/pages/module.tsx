import { useCallback, useEffect, useState } from "react";
import ModuleHero from "../components/Modules/Hero/hero";
import EntityCard from "../components/common/EntityCard";
import PageContainer from "../components/common/PageContainer";

type Module = {
  id: string;
  name: string;
  year_id: string;
};

function isModule(value: unknown): value is Module {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    "year_id" in value &&
    typeof (value as Module).id === "string" &&
    typeof (value as Module).name === "string" &&
    typeof (value as Module).year_id === "string"
  );
}

function normalizeModules(value: unknown): Module[] {
  return Array.isArray(value) ? value.filter(isModule) : [];
}

export default function ModulePage() {
  const [modules, setModules] = useState<Module[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [years, setYears] = useState<{ id: string; name: string }[]>([]);

  const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

  const fetchModules = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await fetch(`${API_BASE}/modules`);
      if (!res.ok) throw new Error(`Failed to fetch modules (${res.status})`);
      const data = await res.json();
      setModules(normalizeModules(data));
    } catch (err) {
      console.error(err);
      setError("Unable to load modules. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  }, [API_BASE]);

  const fetchYears = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/years`);
      if (!res.ok) throw new Error(`Failed to fetch years (${res.status})`);
      const data = await res.json();
      setYears(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  }, [API_BASE]);

  useEffect(() => {
    fetchModules();
    fetchYears();
  }, [fetchModules, fetchYears]);

  const filteredModules = modules.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase()),
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<Module | null>(null);
  const [formName, setFormName] = useState("");
  const [formYearId, setFormYearId] = useState("");

  const openAddForm = () => {
    setEditingModule(null);
    setFormName("");
    setFormYearId("");
    setIsFormOpen(true);
  };

  const openEditForm = (moduleItem: Module) => {
    setEditingModule(moduleItem);
    setFormName(moduleItem.name);
    setFormYearId(moduleItem.year_id);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formYearId) return;

    try {
      const isEditing = editingModule !== null;
      const url = isEditing
        ? `${API_BASE}/modules/${editingModule.id}`
        : `${API_BASE}/modules`;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formName, year_id: formYearId }),
      });
      if (!res.ok) throw new Error(`Failed to save module (${res.status})`);

      const saved = await res.json();
      if (isModule(saved)) {
        if (isEditing) {
          setModules((current) =>
            current.map((m) => (m.id === saved.id ? saved : m)),
          );
        } else {
          setModules((current) => [...current, saved]);
        }
      }

      closeForm();
    } catch (err) {
      console.error(err);
      setError("Unable to save module. Check your backend connection.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/modules/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Failed to delete module (${res.status})`);
      setModules((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      setError("Unable to delete module. Check your backend connection.");
    }
  };

  return (
    <PageContainer>
      <ModuleHero
        title="Modules"
        subtitle="Manage course modules"
        onSearch={setQuery}
        onAdd={openAddForm}
      />

      {error && (
        <div className="rounded-md bg-red-100 px-4 py-3 text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-md bg-gray-100 px-4 py-3 text-gray-700">
          Loading modules...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredModules.map((m) => (
            <EntityCard
              key={m.id}
              title={m.name}
              subtitle={`Year: ${years.find((y) => y.id === m.year_id)?.name ?? "Unknown"}`}
              actions={
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(m)}
                    className="text-yellow-500"
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    className="text-red-500"
                  >
                    🗑️
                  </button>
                </div>
              }
            />
          ))}
        </div>
      )}

      {isFormOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-lg p-6 w-full max-w-md space-y-4"
          >
            <h2 className="text-lg font-semibold">
              {editingModule ? "Edit Module" : "Add Module"}
            </h2>

            <div>
              <label className="block text-sm text-gray-600 mb-1">Name</label>
              <input
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">Year</label>
              <select
                value={formYearId}
                onChange={(e) => setFormYearId(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value="">Select a year</option>
                {years.map((y) => (
                  <option key={y.id} value={y.id}>
                    {y.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={closeForm}
                className="px-4 py-2 text-gray-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </PageContainer>
  );
}
