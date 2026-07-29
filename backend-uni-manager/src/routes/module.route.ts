import express from "express";
import { ModuleController } from "../controllers/module.controller";

const moduleRouter = express.Router();

/**
 * @swagger
 * /modules:
 *   post:
 *     tags:
 *       - Module
 *     summary: Create a new module
 *     description: Adds a new module to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the module
 *               year_id:
 *                 type: string
 *                 description: ID of the academic year the module belongs to
 *     responses:
 *       201:
 *         description: Module created successfully.
 *       500:
 *         description: Server error
 */
moduleRouter.post("/modules", ModuleController.createModule);

/**
 * @swagger
 * /modules/{id}:
 *   get:
 *     tags:
 *       - Module
 *     summary: Get a module by ID
 *     description: Retrieve details of a specific module using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the module
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Module details returned successfully.
 *       404:
 *         description: Module not found.
 *       500:
 *         description: Server error
 */
moduleRouter.get("/modules/:id", ModuleController.getModule);

/**
 * @swagger
 * /modules:
 *   get:
 *     tags:
 *       - Module
 *     summary: Get all modules
 *     description: Retrieve a list of all modules in the system.
 *     responses:
 *       200:
 *         description: List of modules returned successfully.
 *       500:
 *         description: Server error
 */
moduleRouter.get("/modules", ModuleController.getAllModules);

/**
 * @swagger
 * /modules/{id}:
 *   put:
 *     tags:
 *       - Module
 *     summary: Update a module by ID
 *     description: Update details of a specific module using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the module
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
 *                 description: Updated name of the module
 *               year_id:
 *                 type: string
 *                 description: Updated academic year ID
 *     responses:
 *       200:
 *         description: Module updated successfully.
 *       404:
 *         description: Module not found.
 *       500:
 *         description: Server error
 */
moduleRouter.put("/modules/:id", ModuleController.updateModule);

/**
 * @swagger
 * /modules/{id}:
 *   delete:
 *     tags:
 *       - Module
 *     summary: Delete a module by ID
 *     description: Remove a specific module from the system using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the module
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Module deleted successfully.
 *       404:
 *         description: Module not found.
 *       500:
 *         description: Server error
 */
moduleRouter.delete("/modules/:id", ModuleController.deleteModule);

export default moduleRouter;
