import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "University Management System API",
      version: "1.0.0",
      description:
        "API documentation for the University Management System Backend.",
      contact: {
        name: "Support Team",
        email: "fedsi.yasser@gmail.com",
        url: "https://university-manager.com/support",
      },
    },
    servers: [
      {
        url: "http://localhost:8000/api",
        description: "Local development server",
      },
    ],
    tags: [
      {
        name: "University",
        description: "University CRUD operations",
      },
      {
        name: "Faculty",
        description: "Faculty CRUD operations",
      },
      {
        name: "Department",
        description: "Department CRUD operations",
      },
      {
        name: "Year",
        description: "Year CRUD operations",
      },
      {
        name: "Module",
        description: "Module CRUD operations",
      },
      {name: "Note",
        description: "Note CRUD operations",
      },

      {name: "Student",
        description: "Student CRUD operations",
      },
    ],
  },
  apis: [
    "./src/routes/university.route.ts",
    "./src/routes/faculty.route.ts",
    "./src/routes/department.route.ts",
    "./src/routes/year.route.ts",
    "./src/routes/module.route.ts",
    "./src/routes/note.route.ts",
    "./src/routes/student.route.ts",

  ],
};

const swaggerSpec = swaggerJSDoc(options);

export const setupSwagger = (app: Express) => {
  app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      customSiteTitle: "University Management API Docs",
      customCss: ".swagger-ui .topbar {display: none}",
    })
  );
};
