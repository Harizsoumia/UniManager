import express from "express";
import { NoteController } from "../controllers/note.controller";

const noteRouter = express.Router();

/**
 * @swagger
 * /notes:
 *   post:
 *     tags:
 *       - Note
 *     summary: Create a new note
 *     description: Adds a new note to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id:
 *                 type: string
 *                 description: ID of the student the note belongs to
 *               module_id:
 *                 type: string
 *                 description: ID of the module the note belongs to
 *               grade:
 *                 type: number
 *                 format: float
 *                 description: Numeric grade for the note (0-100)
 *     responses:
 *       201:
 *         description: Note created successfully.
 *       500:
 *         description: Server error
 */
noteRouter.post("/notes", NoteController.createNote);

/**
 * @swagger
 * /notes/{id}:
 *   get:
 *     tags:
 *       - Note
 *     summary: Get a note by ID
 *     description: Retrieve details of a specific note using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Note details returned successfully.
 *       404:
 *         description: Note not found.
 *       500:
 *         description: Server error
 */
noteRouter.get("/notes/:id", NoteController.getNote);

/**
 * @swagger
 * /notes:
 *   get:
 *     tags:
 *       - Note
 *     summary: Get all notes
 *     description: Retrieve a list of all notes in the system.
 *     responses:
 *       200:
 *         description: List of notes returned successfully.
 *       500:
 *         description: Server error
 */
noteRouter.get("/notes", NoteController.getAllNotes);

/**
 * @swagger
 * /notes/{id}:
 *   put:
 *     tags:
 *       - Note
 *     summary: Update a note by ID
 *     description: Update details of a specific note using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id:
 *                 type: string
 *                 description: ID of the student the note belongs to
 *               module_id:
 *                 type: string
 *                 description: ID of the module the note belongs to
 *               grade:
 *                 type: number
 *                 format: float
 *                 description: Numeric grade for the note (0-100)
 *     responses:
 *       200:
 *         description: Note updated successfully.
 *       404:
 *         description: Note not found.
 *       500:
 *         description: Server error
 */
noteRouter.put("/notes/:id", NoteController.updateNote);
/**
 * @swagger
 * /notes/{id}:
 *   delete:
 *     tags:
 *       - Note
 *     summary: Delete a note by ID
 *     description: Remove a specific note from the system using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Note deleted successfully.
 *       404:
 *         description: Note not found.
 *       500:
 *         description: Server error
 */
noteRouter.delete("/notes/:id", NoteController.deleteNote);

export default noteRouter;
