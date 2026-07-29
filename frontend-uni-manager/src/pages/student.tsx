import { useCallback, useEffect, useState } from "react";
import StudentHero from "../components/Students/Hero/hero";
import EntityCard from "../components/common/EntityCard";
import PageContainer from "../components/common/PageContainer";

type Student = {
  id: string;
  name: string;
  email: string;
  year_id: string;
};

function isStudent(value: unknown): value is Student {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    "email" in value &&
    "year_id" in value &&
    typeof (value as Student).id === "string" &&
    typeof (value as Student).name === "string" &&
    typeof (value as Student).email === "string" &&
    typeof (value as Student).year_id === "string"
  );
}

function normalizeStudents(value: unknown): Student[] {
  return Array.isArray(value) ? value.filter(isStudent) : [];
}

export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [years, setYears] = useState<{ id: string; name: string }[]>([]);

  const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

  const fetchStudents = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await fetch(`${API_BASE}/students`);
      if (!res.ok) throw new Error(`Failed to fetch students (${res.status})`);
      const data = await res.json();
      setStudents(normalizeStudents(data));
    } catch (err) {
      console.error(err);
      setError("Unable to load students. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  }, [API_BASE]);

  const fetchYears = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/years`);
      if (!res.ok) throw new Error(`Failed to fetch years (${res.status})`);
      const data = await res.json();
      setYears(data);
    } catch (err) {
      console.error(err);
    }
  }, [API_BASE]);

  useEffect(() => {
    fetchStudents();
    fetchYears();
  }, [fetchStudents, fetchYears]);

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.email.toLowerCase().includes(query.toLowerCase()),
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formYearId, setFormYearId] = useState("");

  const openAddForm = () => {
    setEditingStudent(null);
    setFormName("");
    setFormEmail("");
    setFormYearId("");
    setIsFormOpen(true);
  };

  const openEditForm = (student: Student) => {
    setEditingStudent(student);
    setFormName(student.name);
    setFormEmail(student.email);
    setFormYearId(student.year_id);
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formYearId) return;

    try {
      const isEditing = editingStudent !== null;
      const url = isEditing
        ? `${API_BASE}/student/${editingStudent.id}`
        : `${API_BASE}/create-student`;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          year_id: formYearId,
        }),
      });
      if (!res.ok) throw new Error(`Failed to save student (${res.status})`);

      const saved = await res.json();
      if (isStudent(saved)) {
        if (isEditing) {
          setStudents((current) =>
            current.map((s) => (s.id === saved.id ? saved : s)),
          );
        } else {
          setStudents((current) => [...current, saved]);
        }
      }

      closeForm();
    } catch (err) {
      console.error(err);
      setError("Unable to save student. Check your backend connection.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/student/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Failed to delete student (${res.status})`);
      setStudents((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      setError("Unable to delete student. Check your backend connection.");
    }
  };

  return (
    <PageContainer>
      <StudentHero
        title="Student Management"
        subtitle="Manage student records"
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
          Loading students...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredStudents.map((s) => (
            <EntityCard
              key={s.id}
              title={s.name}
              subtitle={`${s.email} • Year: ${years.find((y) => y.id === s.year_id)?.name ?? "Unknown"}`}
              actions={
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(s)}
                    className="text-yellow-500"
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(s.id)}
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
              {editingStudent ? "Edit Student" : "Add Student"}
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
              <label className="block text-sm text-gray-600 mb-1">Email</label>
              <input
                type="email"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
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
