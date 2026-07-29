import { useCallback, useEffect, useState } from "react";
import FacultyHero from "../components/Faculties/Hero/hero";
import EntityCard from "../components/common/EntityCard";
import PageContainer from "../components/common/PageContainer";

type Faculty = {
  id: string;
  name: string;
  university_id: string;
};

function isFaculty(value: unknown): value is Faculty {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    "university_id" in value &&
    typeof (value as Faculty).id === "string" &&
    typeof (value as Faculty).name === "string" &&
    typeof (value as Faculty).university_id === "string"
  );
}

function normalizeFaculties(value: unknown): Faculty[] {
  return Array.isArray(value) ? value.filter(isFaculty) : [];
}

export default function FacultyPage() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";
  const [faculties, setFaculties] = useState<Faculty[]>([]);

  const fetchFaculties = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await fetch(`${API_BASE}/faculties`);
      if (!res.ok) throw new Error(`Failed to fetch faculties (${res.status})`);
      const data = await res.json();
      setFaculties(normalizeFaculties(data));
    } catch (err) {
      console.error(err);
      setError("Unable to load faculties. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  }, [API_BASE]);

  const [universities, setUniversities] = useState<
    { id: string; name: string }[]
  >([]);

  const fetchUniversities = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/universities`);
      if (!res.ok)
        throw new Error(`Failed to fetch universities (${res.status})`);
      const data = await res.json();
      setUniversities(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  }, [API_BASE]);

  useEffect(() => {
    fetchFaculties();
    fetchUniversities();
  }, [fetchFaculties, fetchUniversities]);

  const filteredFaculties = faculties.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase()),
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
  const [formName, setFormName] = useState("");
  const [formUniversityId, setFormUniversityId] = useState("");

  const openAddForm = () => {
    setEditingFaculty(null);
    setFormName("");
    setFormUniversityId("");
    setIsFormOpen(true);
  };

  const openEditForm = (faculty: Faculty) => {
    setEditingFaculty(faculty);
    setFormName(faculty.name);
    setFormUniversityId(faculty.university_id);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formUniversityId) return;

    try {
      const isEditing = editingFaculty !== null;
      const url = isEditing
        ? `${API_BASE}/faculties/${editingFaculty.id}`
        : `${API_BASE}/faculties`;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          university_id: formUniversityId,
        }),
      });
      if (!res.ok) throw new Error(`Failed to save faculty (${res.status})`);

      const saved = await res.json();
      if (isFaculty(saved)) {
        if (isEditing) {
          setFaculties((current) =>
            current.map((f) => (f.id === saved.id ? saved : f)),
          );
        } else {
          setFaculties((current) => [...current, saved]);
        }
      }

      closeForm();
    } catch (err) {
      console.error(err);
      setError("Unable to save faculty. Check your backend connection.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/faculties/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Failed to delete faculty (${res.status})`);
      setFaculties((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      setError("Unable to delete faculty. Check your backend connection.");
    }
  };

  return (
    <PageContainer>
      <FacultyHero
        title="Faculties"
        subtitle="Manage faculties"
        onAdd={openAddForm}
        onSearch={setQuery}
      />

      {error && (
        <div className="rounded-md bg-red-100 px-4 py-3 text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-md bg-gray-100 px-4 py-3 text-gray-700">
          Loading faculties...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFaculties.map((f) => (
            <EntityCard
              key={f.id}
              title={f.name}
              subtitle={`University: ${universities.find((u) => u.id === f.university_id)?.name ?? "Unknown"}`}
              actions={
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(f)}
                    className="text-yellow-500"
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(f.id)}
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
              {editingFaculty ? "Edit Faculty" : "Add Faculty"}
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
                University
              </label>
              <select
                value={formUniversityId}
                onChange={(e) => setFormUniversityId(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value="">Select a university</option>
                {universities.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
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
