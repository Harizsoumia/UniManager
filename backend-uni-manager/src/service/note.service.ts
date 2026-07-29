import { pool } from "../config/db";
import { NoteModel } from "../models/note.model";

// CREATE
async function createNote(note: NoteModel) {
  const { student_id, module_id, grade } = note;

  try {
    const result = await pool.query(
      "INSERT INTO note (id, student_id, module_id, score) VALUES (uuid_generate_v4(), $1, $2, $3) RETURNING *",
      [student_id, module_id, grade]
    );

    return new NoteModel(
      result.rows[0].id,
      result.rows[0].student_id,
      result.rows[0].module_id,
      result.rows[0].score
    );
  } catch (error) {
    console.error("Error creating note: ", error);
    throw error;
  }
}

// READ
async function getNote(id: string) {
  try {
    const result = await pool.query("SELECT * FROM note WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (noteData) =>
        new NoteModel(
          noteData.id,
          noteData.student_id,
          noteData.module_id,
          noteData.score
        )
    );
  } catch (error) {
    console.error("Error getting note: ", error);
    throw error;
  }
}

// READ ALL Notes
async function getAllNotes() {
  try {
    const result = await pool.query("SELECT * FROM note");

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (noteData) =>
        new NoteModel(
          noteData.id,
          noteData.student_id,
          noteData.module_id,
          noteData.score
        )
    );
  } catch (error) {
    console.error("Error getting all notes: ", error);
    throw error;
  }
}

// UPDATE
async function updateNote(note: NoteModel) {
  const { id, student_id, module_id, grade } = note;

  try {
    const result = await pool.query(
      "UPDATE note SET module_id = $1, student_id = $2, score = $3 WHERE id = $4 RETURNING *",
      [module_id, student_id, grade, id]
    );

    return new NoteModel(
      result.rows[0].id,
      result.rows[0].student_id,
      result.rows[0].module_id,
      result.rows[0].score
    );
  } catch (error) {
    console.error("Error updating note: ", error);
    throw error;
  }
}

// DELETE
async function deleteNote(id: string): Promise<boolean> {
  try {
    const result = await pool.query(
      "DELETE FROM note WHERE id = $1 RETURNING *",
      [id]
    );

    return (result.rowCount ?? 0) > 0;
  } catch (error) {
    console.error("Error deleting note: ", error);
    throw error;
  }
}

export { createNote, getNote, getAllNotes, updateNote, deleteNote };
