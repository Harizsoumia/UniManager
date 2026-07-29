import { Request, Response } from "express";
import {
  createYear,
  getYear,
  getAllYears,
  updateYear,
  deleteYear,
} from "../service/year.service";

export const YearController = {
  createYear: async (req: Request, res: Response) => {
     console.log("createYear HIT, body:", req.body);
    try {
      const yearData = req.body;
      const year = await createYear(yearData);
      res.status(201).json(year);
    } catch (err: any) {
      console.error("Error creating year: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getYear: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const year = await getYear(id);

      if (year) {
        res.status(200).json(year);
      } else {
        res.status(404).json({ error: "Year not found" });
      }
    } catch (err: any) {
      console.error("Error getting year: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getAllYears: async (req: Request, res: Response) => {
    try {
      const years = await getAllYears();
      res.status(200).json(years);
    } catch (err: any) {
      console.error("Error getting all years: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  updateYear: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const updatedData = { ...req.body, id };

      const updatedYear = await updateYear(updatedData);

      if (updatedYear) {
        res.status(200).json(updatedYear);
      } else {
        res.status(404).json({ error: "Year not found" });
      }
    } catch (err: any) {
      console.error("Error updating year: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  deleteYear: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const result = await deleteYear(id);

      if (result) {
        res.status(200).json({ message: "Year deleted successfully" });
      } else {
        res.status(404).json({ error: "Year not found" });
      }
    } catch (err: any) {
      console.error("Error deleting year: ", err);
      res.status(500).json({ error: err.message });
    }
  },
};
