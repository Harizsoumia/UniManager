import express from "express";
import { YearController } from "../controllers/year.controller";

const yearRouter = express.Router();

/**
 * @swagger
 * /years:
 *   post:
 *     tags:
 *       - Year
 *     summary: Create a new year
 *     description: Adds a new year to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the year
 *               department_id:
 *                 type: string
 *                 description: ID of the department associated with the year
 *     responses:
 *       201:
 *         description: Year created successfully.
 *       500:
 *         description: Server error
 */
yearRouter.post("/years", YearController.createYear);

/**
 * @swagger
 * /years/{id}:
 *   get:
 *     tags:
 *       - Year
 *     summary: Get a year by ID
 *     description: Retrieve details of a specific year using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the year
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Year details returned successfully.
 *       404:
 *         description: Year not found.
 *       500:
 *         description: Server error
 */
yearRouter.get("/years/:id", YearController.getYear);

/**
 * @swagger
 * /years:
 *   get:
 *     tags:
 *       - Year
 *     summary: Get all years
 *     description: Retrieve a list of all years in the system.
 *     responses:
 *       200:
 *         description: List of years returned successfully.
 *       500:
 *         description: Server error
 */
yearRouter.get("/years", YearController.getAllYears);

/**
 * @swagger
 * /years/{id}:
 *   put:
 *     tags:
 *       - Year
 *     summary: Update a year by ID
 *     description: Update details of a specific year using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the year to be updated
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
 *                 description: Updated name of the year
 *               department_id:
 *                 type: string
 *                 description: Updated department ID
 *     responses:
 *       200:
 *         description: Year updated successfully.
 *       404:
 *         description: Year not found.
 *       500:
 *         description: Server error
 */
yearRouter.put("/years/:id", YearController.updateYear);

/**
 * @swagger
 * /years/{id}:
 *   delete:
 *     tags:
 *       - Year
 *     summary: Delete a year by ID
 *     description: Remove a specific year from the system using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the year to be deleted
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Year deleted successfully.
 *       404:
 *         description: Year not found.
 *       500:
 *         description: Server error
 */
yearRouter.delete("/years/:id", YearController.deleteYear);

export default yearRouter;
