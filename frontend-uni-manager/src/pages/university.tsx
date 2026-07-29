import { useCallback, useEffect, useState } from "react";
import UniversityHero from "../components/Universities/Hero/hero";
import EntityCard from "../components/common/EntityCard";
import PageContainer from "../components/common/PageContainer";

type University = {
  id: string;
  name: string;
  location: string;
  director_name: string;
};

function isUniversity(value: unknown): value is University {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    "location" in value &&
    "director_name" in value &&
    typeof (value as University).id === "string" &&
    typeof (value as University).name === "string" &&
    typeof (value as University).location === "string" &&
    typeof (value as University).director_name === "string"
  );
}

function normalizeUniversities(value: unknown): University[] {
  return Array.isArray(value) ? value.filter(isUniversity) : [];
}

export default function UniversityPage() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

  const fetchUniversities = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await fetch(`${API_URL}/universities`);
      if (!res.ok)
        throw new Error(`Failed to fetch universities (${res.status})`);
      const data = await res.json();
      setUniversities(normalizeUniversities(data));
    } catch (err) {
      console.error(err);
      setError("Unable to load universities. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchUniversities();
  }, [fetchUniversities]);

  const filteredUniversities = universities.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.location.toLowerCase().includes(query.toLowerCase()),
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUniversity, setEditingUniversity] = useState<University | null>(
    null,
  );
  const [formName, setFormName] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formDirectorName, setFormDirectorName] = useState("");

  const openAddForm = () => {
    setEditingUniversity(null);
    setFormName("");
    setFormLocation("");
    setFormDirectorName("");
    setIsFormOpen(true);
  };

  const openEditForm = (university: University) => {
    setEditingUniversity(university);
    setFormName(university.name);
    setFormLocation(university.location);
    setFormDirectorName(university.director_name);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formLocation || !formDirectorName) return;

    try {
      const isEditing = editingUniversity !== null;
      const url = isEditing
        ? `${API_URL}/university/${editingUniversity.id}`
        : `${API_URL}/create-university`;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          location: formLocation,
          director_name: formDirectorName,
        }),
      });
      if (!res.ok) throw new Error(`Failed to save university (${res.status})`);

      const saved = await res.json();
      if (isUniversity(saved)) {
        if (isEditing) {
          setUniversities((current) =>
            current.map((u) => (u.id === saved.id ? saved : u)),
          );
        } else {
          setUniversities((current) => [...current, saved]);
        }
      }

      closeForm();
    } catch (err) {
      console.error(err);
      setError("Unable to save university. Check your backend connection.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/university/${id}`, {
        method: "DELETE",
      });
      if (!res.ok)
        throw new Error(`Failed to delete university (${res.status})`);
      setUniversities((current) => current.filter((u) => u.id !== id));
    } catch (err) {
      console.error(err);
      setError("Unable to delete university. Check your backend connection.");
    }
  };

  return (
    <PageContainer>
      <UniversityHero
        title="University Management"
        subtitle="Manage universities and departments"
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
          Loading universities...
        </div>
      ) : (
        <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredUniversities.map((u) => (
            <EntityCard
              key={u.id}
              title={u.name}
              subtitle={`📍 ${u.location}`}
              badge={`Director: ${u.director_name}`}
              actions={
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(u)}
                    className="text-yellow-500"
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(u.id)}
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
              {editingUniversity ? "Edit University" : "Add University"}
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
                Location
              </label>
              <input
                value={formLocation}
                onChange={(e) => setFormLocation(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Director name
              </label>
              <input
                value={formDirectorName}
                onChange={(e) => setFormDirectorName(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              />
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
