import { pool } from "../config/db";
import { DepartmentModel } from "../models/department.model";

// CREATE
async function createDepartment(department: DepartmentModel) {
  const { name, faculty_id } = department;

  try {
    const result = await pool.query(
      "INSERT INTO department (id, name, faculty_id) VALUES (uuid_generate_v4(), $1, $2) RETURNING *",
      [name, faculty_id]
    );

    return new DepartmentModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].faculty_id
    );
  } catch (error) {
    console.error("Error creating department: ", error);
    throw error;
  }
}

// READ
async function getDepartment(id: string) {
  try {
    const result = await pool.query("SELECT * FROM department WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (departmentData) =>
        new DepartmentModel(
          departmentData.id,
          departmentData.name,
          departmentData.faculty_id
        )
    );
  } catch (error) {
    console.error("Error getting department: ", error);
    throw error;
  }
}

// READ ALL DEPARTMENTS
async function getAllDepartments() {
  try {
    const result = await pool.query("SELECT * FROM department");

    if (result.rows.length === 0) {
      return [];
    }

    return result.rows.map(
      (departmentData) =>
        new DepartmentModel(
          departmentData.id,
          departmentData.name,
          departmentData.faculty_id
        )
    );
  } catch (error) {
    console.error("Error getting all departments: ", error);
    throw error;
  }
}
// UPDATE
async function updateDepartment(id: string, department: DepartmentModel) {
  const { name, faculty_id } = department;

  try {
    const result = await pool.query(
      "UPDATE department SET name = $1, faculty_id = $2 WHERE id = $3 RETURNING *",
      [name, faculty_id, id]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return new DepartmentModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].faculty_id
    );
  } catch (error) {
    console.error("Error updating department: ", error);
    throw error;
  }
}

// DELETE
async function deleteDepartment(id: string) {
  try {
    const result = await pool.query(
      "DELETE FROM department WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return new DepartmentModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].faculty_id
    );
  } catch (error) {
    console.error("Error deleting department: ", error);
    throw error;
  }
}

export {
  createDepartment,
  getDepartment,
  getAllDepartments,
  updateDepartment,
  deleteDepartment,
};
