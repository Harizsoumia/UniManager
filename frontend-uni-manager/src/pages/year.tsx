import { useCallback, useEffect, useState } from "react";
import YearHero from "../components/Years/Hero/hero";
import EntityCard from "../components/common/EntityCard";
import PageContainer from "../components/common/PageContainer";

type Year = {
  id: string;
  name: string;
  department_id: string;
};

function isYear(value: unknown): value is Year {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    "department_id" in value &&
    typeof (value as Year).id === "string" &&
    typeof (value as Year).name === "string" &&
    typeof (value as Year).department_id === "string"
  );
}

function normalizeYears(value: unknown): Year[] {
  return Array.isArray(value) ? value.filter(isYear) : [];
}

export default function YearPage() {
  const [years, setYears] = useState<Year[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [departments, setDepartments] = useState<
    { id: string; name: string }[]
  >([]);

  const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

  const fetchYears = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await fetch(`${API_BASE}/years`);
      if (!res.ok) throw new Error(`Failed to fetch years (${res.status})`);
      const data = await res.json();
      setYears(normalizeYears(data));
    } catch (err) {
      console.error(err);
      setError("Unable to load years. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  }, [API_BASE]);

  const fetchDepartments = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/departments`);
      if (!res.ok)
        throw new Error(`Failed to fetch departments (${res.status})`);
      const data = await res.json();
      setDepartments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  }, [API_BASE]);

  useEffect(() => {
    fetchYears();
    fetchDepartments();
  }, [fetchYears, fetchDepartments]);

  const filteredYears = years.filter((y) =>
    y.name.toLowerCase().includes(query.toLowerCase()),
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingYear, setEditingYear] = useState<Year | null>(null);
  const [formName, setFormName] = useState("");
  const [formDepartmentId, setFormDepartmentId] = useState("");

  const openAddForm = () => {
    setEditingYear(null);
    setFormName("");
    setFormDepartmentId("");
    setIsFormOpen(true);
  };

  const openEditForm = (year: Year) => {
    setEditingYear(year);
    setFormName(year.name);
    setFormDepartmentId(year.department_id);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formDepartmentId) return;

    try {
      const isEditing = editingYear !== null;
      const url = isEditing
        ? `${API_BASE}/years/${editingYear.id}`
        : `${API_BASE}/years`;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          department_id: formDepartmentId,
        }),
      });
      if (!res.ok) throw new Error(`Failed to save year (${res.status})`);

      const saved = await res.json();
      if (isYear(saved)) {
        if (isEditing) {
          setYears((current) =>
            current.map((y) => (y.id === saved.id ? saved : y)),
          );
        } else {
          setYears((current) => [...current, saved]);
        }
      }

      closeForm();
    } catch (err) {
      console.error(err);
      setError("Unable to save year. Check your backend connection.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/years/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Failed to delete year (${res.status})`);
      setYears((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      setError("Unable to delete year. Check your backend connection.");
    }
  };

  return (
    <PageContainer>
      <YearHero
        title="Years"
        subtitle="Manage academic years"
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
          Loading years...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredYears.map((y) => (
            <EntityCard
              key={y.id}
              title={y.name}
              subtitle={`Department: ${departments.find((d) => d.id === y.department_id)?.name ?? "Unknown"}`}
              actions={
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(y)}
                    className="text-yellow-500"
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(y.id)}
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
              {editingYear ? "Edit Year" : "Add Year"}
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
              <label className="block text-sm text-gray-600 mb-1">
                Department
              </label>
              <select
                value={formDepartmentId}
                onChange={(e) => setFormDepartmentId(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value="">Select a department</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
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
