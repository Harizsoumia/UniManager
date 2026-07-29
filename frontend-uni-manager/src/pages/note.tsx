import { useCallback, useEffect, useState } from "react";
import NoteHero from "../components/Notes/Hero/hero";
import PageContainer from "../components/common/PageContainer";

type Note = {
  id: string;
  student_id: string;
  module_id: string;
  grade?: number;
};

function isNote(value: unknown): value is Note {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "student_id" in value &&
    "module_id" in value &&
    typeof (value as Note).id === "string" &&
    typeof (value as Note).student_id === "string" &&
    typeof (value as Note).module_id === "string"
  );
}

function normalizeNotes(value: unknown): Note[] {
  return Array.isArray(value) ? value.filter(isNote) : [];
}

export default function NotePage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [students, setStudents] = useState<{ id: string; name: string }[]>([]);
  const [modules, setModules] = useState<{ id: string; name: string }[]>([]);

  const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

  const fetchNotes = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await fetch(`${API_BASE}/notes`);
      if (!res.ok) throw new Error(`Failed to fetch notes (${res.status})`);
      const data = await res.json();
      setNotes(normalizeNotes(data));
    } catch (err) {
      console.error(err);
      setError("Unable to load notes. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  }, [API_BASE]);

  const fetchStudents = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/students`);
      if (!res.ok) throw new Error(`Failed to fetch students (${res.status})`);
      const data = await res.json();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  }, [API_BASE]);

  const fetchModules = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/modules`);
      if (!res.ok) throw new Error(`Failed to fetch modules (${res.status})`);
      const data = await res.json();
      setModules(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  }, [API_BASE]);

  useEffect(() => {
    fetchNotes();
    fetchStudents();
    fetchModules();
  }, [fetchNotes, fetchStudents, fetchModules]);

  const filteredNotes = notes.filter(
    (note) =>
      note.student_id.toLowerCase().includes(query.toLowerCase()) ||
      note.module_id.toLowerCase().includes(query.toLowerCase()),
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [formStudentId, setFormStudentId] = useState("");
  const [formModuleId, setFormModuleId] = useState("");
  const [formGrade, setFormGrade] = useState("");

  const openAddForm = () => {
    setEditingNote(null);
    setFormStudentId("");
    setFormModuleId("");
    setFormGrade("");
    setIsFormOpen(true);
  };

  const openEditForm = (note: Note) => {
    setEditingNote(note);
    setFormStudentId(note.student_id);
    setFormModuleId(note.module_id);
    setFormGrade(note.grade !== undefined ? String(note.grade) : "");
    setIsFormOpen(true);
  };

  const closeForm = () => setIsFormOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formStudentId || !formModuleId) return;

    try {
      const isEditing = editingNote !== null;
      const url = isEditing
        ? `${API_BASE}/notes/${editingNote.id}`
        : `${API_BASE}/notes`;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: formStudentId,
          module_id: formModuleId,
          ...(formGrade ? { grade: Number(formGrade) } : {}),
        }),
      });
      if (!res.ok) throw new Error(`Failed to save note (${res.status})`);

      const saved = await res.json();
      if (isNote(saved)) {
        if (isEditing) {
          setNotes((current) =>
            current.map((n) => (n.id === saved.id ? saved : n)),
          );
        } else {
          setNotes((current) => [...current, saved]);
        }
      }

      closeForm();
    } catch (err) {
      console.error(err);
      setError("Unable to save note. Check your backend connection.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/notes/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Failed to delete note (${res.status})`);
      setNotes((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      setError("Unable to delete note. Check your backend connection.");
    }
  };

  return (
    <PageContainer>
      <NoteHero
        title="Notes"
        subtitle="Manage student grades"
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
          Loading notes...
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase text-slate-600">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase text-slate-600">
                  Module
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase text-slate-600">
                  Grade
                </th>
                <th className="px-6 py-3 text-right text-sm font-semibold uppercase text-slate-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredNotes.map((note) => (
                <tr key={note.id} className="border-t last:border-b">
                  <td className="px-6 py-4">
                    {students.find((s) => s.id === note.student_id)?.name ??
                      "Unknown"}
                  </td>
                  <td className="px-6 py-4">
                    {modules.find((m) => m.id === note.module_id)?.name ??
                      "Unknown"}
                  </td>
                  <td className="px-6 py-4">{note.grade ?? "—"}</td>
                  <td className="px-6 py-4 text-right text-sm text-slate-600">
                    <button
                      type="button"
                      onClick={() => openEditForm(note)}
                      className="mr-3 text-yellow-500"
                    >
                      ✏️
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(note.id)}
                      className="text-red-500"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isFormOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-lg p-6 w-full max-w-md space-y-4"
          >
            <h2 className="text-lg font-semibold">
              {editingNote ? "Edit Note" : "Add Note"}
            </h2>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Student
              </label>
              <select
                value={formStudentId}
                onChange={(e) => setFormStudentId(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value="">Select a student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">Module</label>
              <select
                value={formModuleId}
                onChange={(e) => setFormModuleId(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value="">Select a module</option>
                {modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">Grade</label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={formGrade}
                onChange={(e) => setFormGrade(e.target.value)}
                className="w-full border rounded px-3 py-2"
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
