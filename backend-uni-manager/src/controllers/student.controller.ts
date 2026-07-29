import { Request, Response } from "express";
import {
  createStudent,
  getStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
} from "../service/student.service";

export const StudentController = {
  createStudent: async (req: Request, res: Response) => {
    try {
      const studentData = req.body;
      const student = await createStudent(studentData);
      res.status(201).json(student);
    } catch (err: any) {
      console.error("Error creating student: ", err);
      res.status(500).json({ error: err.message });
    }
  },
  getStudent: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const student = await getStudent(id);

      if (student) {
        res.status(200).json(student);
      } else {
        res.status(404).json({ error: "Student not found" });
      }
    } catch (err: any) {
      console.error("Error getting student: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  getAllStudents: async (req: Request, res: Response) => {
    try {
      const students = await getAllStudents();
      res.status(200).json(students);
    } catch (err: any) {
      console.error("Error getting all students: ", err);
      res.status(500).json({ error: err.message });
    }
  },

  updateStudent: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const updatedData = { ...req.body, id };
      const updatedStudent = await updateStudent(updatedData);

      if (updatedStudent) {
        res.status(200).json(updatedStudent);
      } else {
        res.status(404).json({ error: "Student not found" });
      }
    } catch (err: any) {
      console.error("Error updating student: ", err);
      res.status(500).json({ error: err.message });
    }
  },
  deleteStudent: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const deleted = await deleteStudent(id);

      if (deleted) {
        res.status(200).json({ message: "Student deleted successfully" });
      } else {
        res.status(404).json({ error: "Student not found" });
      }
    } catch (err: any) {
      console.error("Error deleting student: ", err);
      res.status(500).json({ error: err.message });
    }
  },
};
