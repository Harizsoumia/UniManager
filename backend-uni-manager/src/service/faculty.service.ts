import { pool } from "../config/db";
import { FacultyModel } from "../models/faculty.model";

// CREATE
async function createFaculty(faculty: FacultyModel) {
  const { name, university_id } = faculty;

  try {
    const result = await pool.query(
      "INSERT INTO faculty (id, name, university_id) VALUES (uuid_generate_v4(), $1, $2) RETURNING *",
      [name, university_id]
    );

    return new FacultyModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].university_id
    );
  } catch (error) {
    console.error("Error creating faculty: ", error);
    throw error;
  }
}

// READ
async function getFaculty(id: string) {
  try {
    const result = await pool.query("SELECT * FROM faculty WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (facultyData) =>
        new FacultyModel(
          facultyData.id,
          facultyData.name,
          facultyData.university_id
        )
    );
  } catch (error) {
    console.error("Error getting faculty: ", error);
    throw error;
  }
}

// READ ALL FACULTIES
async function getAllFaculties() {
  try {
    const result = await pool.query("SELECT * FROM faculty");

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (facultyData) =>
        new FacultyModel(
          facultyData.id,
          facultyData.name,
          facultyData.university_id
        )
    );
  } catch (error) {
    console.error("Error getting all faculties: ", error);
    throw error;
  }
}

// UPDATE
async function updateFaculty(faculty: FacultyModel) {
  const { id, name, university_id } = faculty;

  try {
    const result = await pool.query(
      "UPDATE faculty SET name = $1, university_id = $2 WHERE id = $3 RETURNING *",
      [name, university_id, id]
    );

    return new FacultyModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].university_id
    );
  } catch (error) {
    console.error("Error updating faculty: ", error);
    throw error;
  }
}

// DELETE
async function deleteFaculty(id: string): Promise<boolean> {
  try {
    const result = await pool.query(
      "DELETE FROM faculty WHERE id = $1 RETURNING *",
      [id]
    );

    return (result.rowCount ?? 0) > 0;
  } catch (error) {
    console.error("Error deleting faculty: ", error);
    throw error;
  }
}

export {
  createFaculty,
  getFaculty,
  getAllFaculties,
  updateFaculty,
  deleteFaculty,
};
