import express from "express";
import { DepartmentController } from "../controllers/department.controller";

const departmentRouter = express.Router();

/**
 * @swagger
 * /departments:
 *   post:
 *     tags:
 *       - Department
 *     summary: Create a new department
 *     description: Adds a new department to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the department
 *               faculty_id:
 *                 type: string
 *                 description: ID of the faculty the department belongs to
 *     responses:
 *       201:
 *         description: Department created successfully.
 *       500:
 *         description: Server error
 */
departmentRouter.post(
  "/create-department",
  DepartmentController.createDepartment
);

/**
 * @swagger
 * /departments/{id}:
 *   get:
 *     tags:
 *       - Department
 *     summary: Get a department by ID
 *     description: Retrieve details of a specific department using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the department
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Department details returned successfully.
 *       404:
 *         description: Department not found.
 *       500:
 *         description: Server error
 */
departmentRouter.get("/department/:id", DepartmentController.getDepartment);

/**
 * @swagger
 * /departments:
 *   get:
 *     tags:
 *       - Department
 *     summary: Get all departments
 *     description: Retrieve a list of all departments in the system.
 *     responses:
 *       200:
 *         description: List of all departments returned successfully.
 *       500:
 *         description: Server error
 */
departmentRouter.get("/departments", DepartmentController.getAllDepartments);

/**
 * @swagger
 * /departments/{id}:
 *   put:
 *     tags:
 *       - Department
 *     summary: Update a department by ID
 *     description: Update details of a specific department using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the department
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
 *                 description: Name of the department
 *               faculty_id:
 *                 type: string
 *                 description: ID of the faculty the department belongs to
 *     responses:
 *       200:
 *         description: Department updated successfully.
 *       404:
 *         description: Department not found.
 *       500:
 *         description: Server error
 */
departmentRouter.put("/department/:id", DepartmentController.updateDepartment);

/**
 * @swagger
 * /departments/{id}:
 *   delete:
 *     tags:
 *       - Department
 *     summary: Delete a department by ID
 *     description: Remove a specific department from the system using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the department
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Department deleted successfully.
 *       404:
 *         description: Department not found.
 *       500:
 *         description: Server error
 */
departmentRouter.delete(
  "/department/:id",
  DepartmentController.deleteDepartment
);

export default departmentRouter;
