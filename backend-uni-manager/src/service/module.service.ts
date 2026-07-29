import { pool } from "../config/db";
import { ModuleModel } from "../models/module.model";

// CREATE
async function createModule(module: ModuleModel) {
  const { name, year_id } = module;

  try {
    const result = await pool.query(
      "INSERT INTO module (id, name, year_id) VALUES (uuid_generate_v4(), $1, $2) RETURNING *",
      [name, year_id]
    );

    return new ModuleModel(
      result.rows[0].id,
      result.rows[0].name,
      result.rows[0].year_id
    );
  } catch (error) {
    console.error("Error creating module: ", error);
    throw error;
  }
}

// READ
async function getModule(id: string) {
  try {
    const result = await pool.query("SELECT * FROM module WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (moduleData) =>
        new ModuleModel(moduleData.id, moduleData.name, moduleData.year_id)
    );
  } catch (error) {
    console.error("Error getting module: ", error);
    throw error;
  }
}

// READ ALL Modules
async function getAllModules() {
  try {
    const result = await pool.query("SELECT * FROM module");

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (moduleData) =>
        new ModuleModel(moduleData.id, moduleData.name, moduleData.year_id)
    );
  } catch (error) {
    console.error("Error getting all modules: ", error);
    throw error;
  }
}

// UPDATE
async function updateModule(module: ModuleModel) {
  const { id, name, year_id } = module;

  try {
    const result = await pool.query(
      "UPDATE module SET name = $1, year_id = $2 WHERE id = $3 RETURNING *",
      [name, year_id, id]
    );

    return new ModuleModel(
      result.rows[0].id,
      result.rows[0].name,

      result.rows[0].year_id
    );
  } catch (error) {
    console.error("Error updating module: ", error);
    throw error;
  }
}

// DELETE
async function deleteModule(id: string): Promise<boolean> {
  try {
    const result = await pool.query(
      "DELETE FROM module WHERE id = $1 RETURNING *",
      [id]
    );

    return (result.rowCount ?? 0) > 0;
  } catch (error) {
    console.error("Error deleting module: ", error);
    throw error;
  }
}

export { createModule, getModule, getAllModules, updateModule, deleteModule };
