import { useCallback, useEffect, useState } from "react";
import DepartementHero from "../components/Departements/Hero/hero";
import EntityCard from "../components/common/EntityCard";
import PageContainer from "../components/common/PageContainer";

type Department = {
  id: string;
  name: string;
  faculty_id: string;
};

function isDepartment(value: unknown): value is Department {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    "faculty_id" in value &&
    typeof (value as Department).id === "string" &&
    typeof (value as Department).name === "string" &&
    typeof (value as Department).faculty_id === "string"
  );
}

function normalizeDepartments(value: unknown): Department[] {
  return Array.isArray(value) ? value.filter(isDepartment) : [];
}

export default function DepartementPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

  const fetchDepartments = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await fetch(`${API_BASE}/departments`);
      if (!res.ok)
        throw new Error(`Failed to fetch departments (${res.status})`);
      const data = await res.json();
      setDepartments(normalizeDepartments(data));
    } catch (err) {
      console.error(err);
      setError("Unable to load departments. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  }, [API_BASE]);

  const [faculties, setFaculties] = useState<{ id: string; name: string }[]>(
    [],
  );

  const fetchFaculties = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await fetch(`${API_BASE}/faculties`);
      if (!res.ok) throw new Error(`Failed to fetch faculties (${res.status})`);
      const data = await res.json();
      setFaculties(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load faculties. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  }, [API_BASE]);

  useEffect(() => {
    fetchDepartments();
    fetchFaculties();
  }, [fetchDepartments, fetchFaculties]);

  const filteredDepartments = departments.filter(
    (dept) =>
      dept.name.toLowerCase().includes(query.toLowerCase()) ||
      dept.faculty_id.toLowerCase().includes(query.toLowerCase()),
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(
    null,
  );
  const [formName, setFormName] = useState("");
  const [formFacultyId, setFormFacultyId] = useState("");

  const openAddForm = () => {
    setEditingDepartment(null);
    setFormName("");
    setFormFacultyId("");
    setIsFormOpen(true);
  };

  const openEditForm = (department: Department) => {
    setEditingDepartment(department);
    setFormName(department.name);
    setFormFacultyId(department.faculty_id);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formFacultyId) return;

    try {
      const isEditing = editingDepartment !== null;
      const url = isEditing
        ? `${API_BASE}/department/${editingDepartment.id}`
        : `${API_BASE}/create-department`;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          faculty_id: formFacultyId,
        }),
      });
      if (!res.ok) throw new Error(`Failed to save department (${res.status})`);

      const saved = await res.json();

      if (isEditing) {
        setDepartments((current) =>
          current.map((d) => (d.id === saved.id ? saved : d)),
        );
      } else {
        setDepartments((current) => [...current, saved]);
      }

      closeForm();
    } catch (err) {
      console.error(err);
      setError("Unable to save department. Check your backend connection.");
    }
  };
  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/department/${id}`, {
        method: "DELETE",
      });

      if (!res.ok)
        throw new Error(`Failed to delete department (${res.status})`);

      setDepartments((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      setError("Unable to delete department. Check your backend connection.");
    }
  };

  return (
    <PageContainer>
      <DepartementHero
        title="Departments"
        subtitle="Manage departments"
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
          Loading departments...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDepartments.map((d) => (
            <EntityCard
              key={d.id}
              title={d.name}
              subtitle={`Faculty: ${faculties.find((f) => f.id === d.faculty_id)?.name ?? "Unknown"}`}
              actions={
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(d)}
                    className="text-yellow-500"
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(d.id)}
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
              {editingDepartment ? "Edit Department" : "Add Department"}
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
                Faculty
              </label>
              <select
                value={formFacultyId}
                onChange={(e) => setFormFacultyId(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value="">Select a faculty</option>
                {faculties.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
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
