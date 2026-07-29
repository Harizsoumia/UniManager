import { Request, Response } from "express";
import {
  createNote,
  getNote,
  getAllNotes,
  updateNote,
  deleteNote,
} from "../service/note.service";

export const NoteController = {
  createNote: async (req: Request, res: Response) => {
    try {
      const noteData = req.body;
      const note = await createNote(noteData);
      res.status(201).json(note);
    } catch (err: any) {
      console.error("Error creating note : ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getNote: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const note = await getNote(id);

      if (note) {
        res.status(200).json(note);
      } else {
        res.status(404).json({ error: "note not found" });
      }
    } catch (err: any) {
      console.error("Error getting note: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getAllNotes: async (req: Request, res: Response) => {
    try {
      const Notes = await getAllNotes();
      res.status(200).json(Notes);
    } catch (err: any) {
      console.error("Error getting all Notes: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  updateNote: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const updatedData = { ...req.body, id };

      const updatedNote = await updateNote(updatedData);

      if (updatedNote) {
        res.status(200).json(updatedNote);
      } else {
        res.status(404).json({ error: "note not found" });
      }
    } catch (err: any) {
      console.error("Error updating note: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  deleteNote: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const deleted = await deleteNote(id);

      if (deleted) {
        res.status(200).json({ message: "note deleted successfully" });
      } else {
        res.status(404).json({ error: "note not found" });
      }
    } catch (err: any) {
      console.error("Error deleting note: ", err);
      res.status(500).json({ error: err.message });
    }
  },
};
