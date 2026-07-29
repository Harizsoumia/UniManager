import { Request, Response } from "express";
import {
  createDepartment,
  getDepartment,
  getAllDepartments,
  updateDepartment,
  deleteDepartment,
} from "../service/department.service";

export const DepartmentController = {
  createDepartment: async (req: Request, res: Response) => {
    try {
      const departmentData = req.body;
      const department = await createDepartment(departmentData);
      res.status(201).json(department);
    } catch (err: any) {
      console.error("Error creating department: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getDepartment: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const department = await getDepartment(id);

      if (department) {
        res.status(200).json(department);
      } else {
        res.status(404).json({ error: "Department not found" });
      }
    } catch (err: any) {
      console.error("Error getting department: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getAllDepartments: async (req: Request, res: Response) => {
    try {
      const departments = await getAllDepartments();
      res.status(200).json(departments);
    } catch (err: any) {
      console.error("Error getting all departments: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  updateDepartment: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const updatedData = { ...req.body, id };

      const updatedDepartment = await updateDepartment(id, updatedData);

      if (updatedDepartment) {
        res.status(200).json(updatedDepartment);
      } else {
        res.status(404).json({ error: "Department not found" });
      }
    } catch (err: any) {
      console.error("Error updating department: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  deleteDepartment: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const deletedDepartment = await deleteDepartment(id);

      if (deletedDepartment) {
        res.status(200).json({ message: "Department deleted successfully" });
      } else {
        res.status(404).json({ error: "Department not found" });
      }
    } catch (err: any) {
      console.error("Error deleting department: ", err);
      res.status(500).json({ error: err.message });
    }
  },
};
