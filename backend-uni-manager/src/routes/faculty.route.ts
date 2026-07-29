import express from "express";
import { FacultyController } from "../controllers/faculty.controller";

const facultyRouter = express.Router();

/**
 * @swagger
 * /faculties:
 *   post:
 *     tags:
 *       - Faculty
 *     summary: Create a new faculty
 *     description: Adds a new faculty to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the faculty
 *               university_id:
 *                 type: string
 *                 description: ID of the university the faculty belongs to
 *     responses:
 *       201:
 *         description: Faculty created successfully.
 *       500:
 *         description: Server error
 */
facultyRouter.post("/faculties", FacultyController.createFaculty);

/**
 * @swagger
 * /faculties/{id}:
 *   get:
 *     tags:
 *       - Faculty
 *     summary: Get a faculty by ID
 *     description: Retrieve details of a specific faculty using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the faculty
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Faculty details returned successfully.
 *       404:
 *         description: Faculty not found.
 *       500:
 *         description: Server error
 */
facultyRouter.get("/faculties/:id", FacultyController.getFaculty);

/**
 * @swagger
 * /faculties:
 *   get:
 *     tags:
 *       - Faculty
 *     summary: Get all faculties
 *     description: Retrieve a list of all faculties in the system.
 *     responses:
 *       200:
 *         description: List of faculties returned successfully.
 *       500:
 *         description: Server error
 */
facultyRouter.get("/faculties", FacultyController.getAllFaculties);

/**
 * @swagger
 * /faculties/{id}:
 *   put:
 *     tags:
 *       - Faculty
 *     summary: Update a faculty by ID
 *     description: Update details of a specific faculty using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the faculty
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
 *                 description: Name of the faculty
 *               university_id:
 *                 type: string
 *                 description: ID of the university the faculty belongs to
 *     responses:
 *       200:
 *         description: Faculty updated successfully.
 *       404:
 *         description: Faculty not found.
 *       500:
 *         description: Server error
 */
facultyRouter.put("/faculties/:id", FacultyController.updateFaculty);

/**
 * @swagger
 * /faculties/{id}:
 *   delete:
 *     tags:
 *       - Faculty
 *     summary: Delete a faculty by ID
 *     description: Remove a specific faculty from the system using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the faculty
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Faculty deleted successfully.
 *       404:
 *         description: Faculty not found.
 *       500:
 *         description: Server error
 */
facultyRouter.delete("/faculties/:id", FacultyController.deleteFaculty);

export default facultyRouter;
