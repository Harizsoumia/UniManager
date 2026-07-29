import { Request, Response } from "express";
import {
  createModule,
  getModule,
  getAllModules,
  updateModule,
  deleteModule,
} from "../service/module.service";

export const ModuleController = {
  createModule: async (req: Request, res: Response) => {
    try {
      const moduleData = req.body;
      const module = await createModule(moduleData);
      res.status(201).json(module);
    } catch (err: any) {
      console.error("Error creating module: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getModule: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const module = await getModule(id);

      if (module) {
        res.status(200).json(module);
      } else {
        res.status(404).json({ error: "module not found" });
      }
    } catch (err: any) {
      console.error("Error getting module: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getAllModules: async (req: Request, res: Response) => {
    try {
      const Modules = await getAllModules();
      res.status(200).json(Modules);
    } catch (err: any) {
      console.error("Error getting all Modules: ", err);
      res.status(500).json({ error: err.message });
    }
  },
  updateModule: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const updatedData = { ...req.body, id };

      const updatedModule = await updateModule(updatedData);

      if (updatedModule) {
        res.status(200).json(updatedModule);
      } else {
        res.status(404).json({ error: "module not found" });
      }
    } catch (err: any) {
      console.error("Error updating module: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  deleteModule: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const deleted = await deleteModule(id);

      if (deleted) {
        res.status(200).json({ message: "module deleted successfully" });
      } else {
        res.status(404).json({ error: "module not found" });
      }
    } catch (err: any) {
      console.error("Error deleting module: ", err);
      res.status(500).json({ error: err.message });
    }
  },
};
