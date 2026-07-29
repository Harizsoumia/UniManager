import { Request, Response } from "express";
import {
  createUniversity,
  getUniversities,
  getAllUniversities,
  updateUniversity,
  deleteUniversity,
} from "../service/university.service";

export const UniversityController = {
  createUniversity: async (req: Request, res: Response) => {
    try {
      const universityData = req.body;
      const university = await createUniversity(universityData);
      res.status(201).json(university);
    } catch (err: any) {
      console.error("Error creating university: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getUniversity: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const university = await getUniversities(id);

      if (university) {
        res.status(200).json(university);
      } else {
        res.status(404).json({ error: "University not found" });
      }
    } catch (err: any) {
      console.error("Error getting university: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getAllUniversities: async (req: Request, res: Response) => {
    try {
      const universities = await getAllUniversities();
      res.status(200).json(universities);
    } catch (err: any) {
      console.error("Error getting all universities: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  updateUniversity: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const updatedData = { ...req.body, id };

      const updatedUniversity = await updateUniversity(updatedData);

      if (updatedUniversity) {
        res.status(200).json(updatedUniversity);
      } else {
        res.status(404).json({ error: "University not found" });
      }
    } catch (err: any) {
      console.error("Error updating university: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  deleteUniversity: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const deleted = await deleteUniversity(id);

      if (deleted) {
        res.status(200).json({ message: "University deleted successfully" });
      } else {
        res.status(404).json({ error: "University not found" });
      }
    } catch (err: any) {
      console.error("Error deleting university: ", err);
      res.status(500).json({ error: err.message });
    }
  },
};
