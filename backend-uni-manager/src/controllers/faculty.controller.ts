import { Request, Response } from "express";
import {
  createFaculty,
  getFaculty,
  getAllFaculties,
  updateFaculty,
  deleteFaculty,
} from "../service/faculty.service";

export const FacultyController = {
  createFaculty: async (req: Request, res: Response) => {
    try {
      const facultyData = req.body;
      const faculty = await createFaculty(facultyData);
      res.status(201).json(faculty);
    } catch (err: any) {
      console.error("Error creating faculty: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getFaculty: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const faculty = await getFaculty(id);

      if (faculty) {
        res.status(200).json(faculty);
      } else {
        res.status(404).json({ error: "Faculty not found" });
      }
    } catch (err: any) {
      console.error("Error getting faculty: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getAllFaculties: async (req: Request, res: Response) => {
    try {
      const faculties = await getAllFaculties();
      res.status(200).json(faculties);
    } catch (err: any) {
      console.error("Error getting all faculties: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  updateFaculty: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const updatedData = { ...req.body, id };

      const updatedFaculty = await updateFaculty(updatedData);

      if (updatedFaculty) {
        res.status(200).json(updatedFaculty);
      } else {
        res.status(404).json({ error: "Faculty not found" });
      }
    } catch (err: any) {
      console.error("Error updating faculty: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  deleteFaculty: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const deleted = await deleteFaculty(id);

      if (deleted) {
        res.status(200).json({ message: "Faculty deleted successfully" });
      } else {
        res.status(404).json({ error: "Faculty not found" });
      }
    } catch (err: any) {
      console.error("Error deleting faculty: ", err);
      res.status(500).json({ error: err.message });
    }
  },
};
