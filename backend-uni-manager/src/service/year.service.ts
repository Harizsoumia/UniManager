import { pool } from "../config/db";
import { YearModel } from "../models/year.model";

// CREATE
async function createYear(year: YearModel) {
  const { name, department_id } = year;

  try {
    const result = await pool.query(
      "INSERT INTO year (id, name, department_id) VALUES (uuid_generate_v4(), $1, $2) RETURNING *",
      [name, department_id]
    );

    return new YearModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].department_id
    );
  } catch (error) {
    console.error("Error creating year: ", error);
    throw error;
  }
}

// READ
async function getYear(id: string) {
  try {
    const result = await pool.query("SELECT * FROM year WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (yearData) =>
        new YearModel(yearData.id, yearData.name, yearData.department_id)
    );
  } catch (error) {
    console.error("Error getting year: ", error);
    throw error;
  }
}

// READ ALL YEARS
async function getAllYears() {
  try {
    const result = await pool.query("SELECT * FROM year");

    if (result.rows.length === 0) {
      return [];
    }

    return result.rows.map(
      (yearData) =>
        new YearModel(yearData.id, yearData.name, yearData.department_id)
    );
  } catch (error) {
    console.error("Error getting all years: ", error);
    throw error;
  }
}

// UPDATE
async function updateYear(year: YearModel) {
  const { id, name, department_id } = year;

  try {
    const result = await pool.query(
      "UPDATE year SET name = $1, department_id = $2 WHERE id = $3 RETURNING *",
      [name, department_id, id]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return new YearModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].department_id
    );
  } catch (error) {
    console.error("Error updating year: ", error);
    throw error;
  }
}

// DELETE
async function deleteYear(id: string) {
  try {
    const result = await pool.query("DELETE FROM year WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return null;
    }

    return { message: "Year deleted successfully" };
  } catch (error) {
    console.error("Error deleting year: ", error);
    throw error;
  }
}

export { createYear, getYear, getAllYears, updateYear, deleteYear };
