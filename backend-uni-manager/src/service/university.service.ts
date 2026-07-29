import { pool } from "../config/db";
import { UniversityModel } from "../models/university.model";

// CREATE
async function createUniversity(university: UniversityModel) {
  const { name, location, director_name } = university;

  try {
    const result = await pool.query(
      "INSERT INTO university (id, name, location, director_name) VALUES (uuid_generate_v4(), $1, $2, $3) RETURNING *",
      [name, location, director_name]
    );

    return new UniversityModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].location,
      result.rows[0].director_name
    );
  } catch (error) {
    console.error("Error creating university: ", error);
    throw error;
  }
}

// READ
async function getUniversities(id: string) {
  try {
    const result = await pool.query("SELECT * FROM university WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return [];
    }

    return result.rows.map(
      (universityData) =>
        new UniversityModel(
          universityData.id,
          universityData.name,
          universityData.location,
          universityData.director_name
        )
    );
  } catch (error) {
    console.error("Error getting universities: ", error);
    throw error;
  }
}

// READ ALL UNIVERSITIES
async function getAllUniversities() {
  try {
    const result = await pool.query("SELECT * FROM university");

    if (result.rows.length === 0) {
      return [];
    }

    return result.rows.map(
      (universityData) =>
        new UniversityModel(
          universityData.id,
          universityData.name,
          universityData.location,
          universityData.director_name
        )
    );
  } catch (error) {
    console.error("Error getting all universities: ", error);
    throw error;
  }
}

// UPDATE
async function updateUniversity(university: UniversityModel) {
  const { id, name, location, director_name } = university;

  try {
    const result = await pool.query(
      "UPDATE university SET name = $1, location = $2, director_name = $3 WHERE id = $4 RETURNING *",
      [name, location, director_name, id]
    );

    if (result.rows.length === 0) {
      return null;
    }

    const updatedUniversityData = result.rows[0];

    return new UniversityModel(
      updatedUniversityData.id,
      updatedUniversityData.name,
      updatedUniversityData.location,
      updatedUniversityData.director_name
    );
  } catch (error) {
    console.error("Error updating university: ", error);
    throw error;
  }
}

// DELETE
async function deleteUniversity(id: string): Promise<boolean> {
  try {
    const result = await pool.query(
      "DELETE FROM university WHERE id = $1 RETURNING *",
      [id]
    );

    return (result.rowCount ?? 0) > 0;
  } catch (error) {
    console.error("Error deleting university: ", error);
    throw error;
  }
}

export {
  createUniversity,
  getUniversities,
  getAllUniversities,
  updateUniversity,
  deleteUniversity,
};
