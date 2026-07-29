import express from "express";
import cors from "cors";
import { setupSwagger } from "./config/swagger";
import universityRouter from "./routes/university.route";
import facultyRouter from "./routes/faculty.route";
import departmentRouter from "./routes/department.route";
import yearRouter from "./routes/year.route";
import moduleRouter from "./routes/module.route";
import noteRouter from "./routes/note.route";
import studentRouter from "./routes/student.route";

export const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup Swagger
setupSwagger(app);

// Routes
app.use(
  "/api",
  universityRouter,
  facultyRouter,
  departmentRouter,
  yearRouter,
  moduleRouter,
  noteRouter,
  studentRouter
);
