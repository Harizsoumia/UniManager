import { pool } from "../config/db";
import { StudentModel } from "../models/student.model";
// CREATE
async function createStudent(student: StudentModel) {
  const { name, email, year_id } = student;

  try {
    const result = await pool.query(
      "INSERT INTO student (id, name, email, year_id) VALUES (uuid_generate_v4(), $1, $2, $3) RETURNING *",
      [name, email, year_id]
    );

    return new StudentModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].email,
      result.rows[0].year_id
    );
  } catch (error) {
    console.error("Error creating student: ", error);
    throw error;
  }
}

// READ
async function getStudent(id: string) {
  try {
    const result = await pool.query("SELECT * FROM student WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (studentData) =>
        new StudentModel(
          studentData.id,
          studentData.name,
          studentData.email,
          studentData.year_id
        )
    );
  } catch (error) {
    console.error("Error getting students: ", error);
    throw error;
  }
}

// READ ALL STUDENTS
async function getAllStudents() {
  try {
    const result = await pool.query("SELECT * FROM student");

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (studentData) =>
        new StudentModel(
          studentData.id,
          studentData.name,
          studentData.email,
          studentData.year_id
        )
    );
  } catch (error) {
    console.error("Error getting all students: ", error);
    throw error;
  }
}

// UPDATE
async function updateStudent(student: StudentModel) {
  const { id, name, email, year_id } = student;

  try {
    const result = await pool.query(
      "UPDATE student SET name = $1, email = $2, year_id = $3 WHERE id = $4 RETURNING *",
      [name, email, year_id, id]
    );

    if (result.rows.length === 0) {
      return null;
    }

    const updatedStudentData = result.rows[0];

    return new StudentModel(
      updatedStudentData.id,
      updatedStudentData.name,
      updatedStudentData.email,
      updatedStudentData.year_id
    );
  } catch (error) {
    console.error("Error updating student: ", error);
    throw error;
  }
}
// DELETE
async function deleteStudent(id: String): Promise<boolean> {
  try {
    const result = await pool.query(
      "DELETE FROM student WHERE id = $1 RETURNING *",
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  } catch (error) {
    console.error("Error deleting student: ", error);
    throw error;
  }
}

export {
  createStudent,
  getStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
};
