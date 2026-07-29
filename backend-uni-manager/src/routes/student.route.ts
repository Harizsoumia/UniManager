import express from "express";
import { StudentController } from "../controllers/student.controller";

const studentRouter = express.Router();

/**
 * @swagger
 * /create-student:
 *   post:
 *     tags:
 *       - Student
 *     summary: Create a new Student
 *     description: Adds a new Student to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the Student
 *               email:
 *                 type: string
 *                 description: email of the Student
 *               year_id:
 *                 type: string
 *                 description: Id of the student year
 *     responses:
 *       201:
 *         description: Student created successfully.
 *       500:
 *         description: Server error
 */
studentRouter.post("/create-student", StudentController.createStudent);

/**
 * @swagger
 * /student/{id}:
 *   get:
 *     tags:
 *       - Student
 *     summary: Get a Student by ID
 *     description: Retrieve details of a specific Student using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the Student
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Student details returned successfully.
 *       404:
 *         description: Student not found.
 */
studentRouter.get("/student/:id", StudentController.getStudent);
/**
 * @swagger
 * /students:
 *   get:
 *     tags:
 *       - Student
 *     summary: Get all Students
 *     description: Retrieve a list of all Students in the system.
 *     responses:
 *       200:
 *         description: List of Students returned successfully.
 */
studentRouter.get("/students", StudentController.getAllStudents);
/**
 * @swagger
 * /student/{id}:
 *   put:
 *     tags:
 *       - Student
 *     summary: Update a Student by ID
 *     description: Update details of a specific Student using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the Student
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Updated name of the Student
 *               email:
 *                 type: string
 *                 description: Updated email of the Student
 *               year_id:
 *                 type: string
 *                 description: Updated year ID of the Student
 *     responses:
 *       200:
 *         description: Student updated successfully.
 */
studentRouter.put("/student/:id", StudentController.updateStudent);
/**
 * @swagger
 * /student/{id}:
 *   delete:
 *     tags:
 *       - Student
 *     summary: Delete a Student by ID
 *     description: Remove a specific Student from the system using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the Student
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Student deleted successfully.
 *       404:
 *         description: Student not found.
 */
studentRouter.delete("/student/:id", StudentController.deleteStudent);

export default studentRouter;
