import express from "express";
import { UniversityController } from "../controllers/university.controller";

const universityRouter = express.Router();

/**
 * @swagger
 * /create-university:
 *   post:
 *     tags:
 *       - University
 *     summary: Create a new university
 *     description: Adds a new university to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the university
 *               location:
 *                 type: string
 *                 description: Location of the university
 *               director_name:
 *                 type: string
 *                 description: Name of the university director
 *     responses:
 *       201:
 *         description: University created successfully.
 *       500:
 *         description: Server error
 */
universityRouter.post(
  "/create-university",
  UniversityController.createUniversity
);

/**
 * @swagger
 * /university/{id}:
 *   get:
 *     tags:
 *       - University
 *     summary: Get a university by ID
 *     description: Retrieve details of a specific university using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the university
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: University details returned successfully.
 *       404:
 *         description: University not found.
 *       500:
 *         description: Server error
 */
universityRouter.get("/university/:id", UniversityController.getUniversity);

/**
 * @swagger
 * /universities:
 *   get:
 *     tags:
 *       - University
 *     summary: Get all universities
 *     description: Retrieve a list of all universities in the system.
 *     responses:
 *       200:
 *         description: A list of universities retrieved successfully.
 *       500:
 *         description: Server error
 */
universityRouter.get("/universities", UniversityController.getAllUniversities);

/**
 * @swagger
 * /university/{id}:
 *   put:
 *     tags:
 *       - University
 *     summary: Update a university
 *     description: Modify an existing university's details.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the university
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
 *                 description: Updated name of the university
 *               location:
 *                 type: string
 *                 description: Updated location of the university
 *               director_name:
 *                 type: string
 *                 description: Updated name of the university director
 *     responses:
 *       200:
 *         description: University updated successfully.
 *       404:
 *         description: University not found.
 *       500:
 *         description: Server error
 */
universityRouter.put("/university/:id", UniversityController.updateUniversity);

/**
 * @swagger
 * /university/{id}:
 *   delete:
 *     tags:
 *       - University
 *     summary: Delete a university
 *     description: Remove a university from the system using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the university
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: University deleted successfully.
 *       404:
 *         description: University not found.
 *       500:
 *         description: Server error
 */
universityRouter.delete(
  "/university/:id",
  UniversityController.deleteUniversity
);

export default universityRouter;
