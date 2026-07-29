# University Management System - Backend

## Description
A robust backend system for managing university hierarchies (faculties → departments → years → students) with TypeScript, Express, and PostgreSQL.

## Technologies
- **Backend**: Node.js + Express
- **Language**: TypeScript
- **Database**: PostgreSQL (No ORM, raw queries)
- **ID Generation**: UUID v4
- **API Docs**: Swagger
- **Package Manager**: npm

## Quick Start

### Prerequisites
- Node.js v18+
- PostgreSQL v15+
- npm installed

### Installation
1. Clone repo:
   ```bash
   git clone https://github.com/yasserfedsi/backend-uni-manager.git
   cd backend-uni-manager
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup environment:
   ```bash
   .env.example .env
   # Edit .env with your credentials
   ```
4. Start dev server:
   ```bash
   npm run dev
   ```

## Project Structure
```bash
src/
├── config/         # Config files
├── controllers/    # Route handlers
├── services/       # Business logic
├── database/       # DB Queries
├── models/         # DB Models
├── routes/         # Express routers
├── app.ts          # Express setup
server.ts           # Entry point
```

## Environment Variables
```ini
PORT=8000
DATABASE_URL="postgresql://<user>:<password>@<host>:<port>/university_manager"
```
Ensure that the placeholders `user`, `password`, `host`, and `port` are replaced with the appropriate values from your PostgreSQL setup.

## API Endpoints
### Universities
- **POST** `/universities` - Create university
- **GET** `/universities` - List all
- **GET** `/universities/:id` - Get details
- **PUT** `/universities/:id` - Update
- **DELETE** `/universities/:id` - Remove

### Faculties
- **POST** `/faculties` - Create faculty
- **GET** `/faculties?universityId=id` - Filter by university
- **POST** `/faculties/:id/departments` - Add department

### Students
- **POST** `/students` - Enroll student
- **GET** `/students?yearId=id` - Filter by year
- **POST** `/students/:id/notes` - Add grade

_(Full endpoint documentation available in Swagger UI at `/api-docs`)_

## Development Scripts
| Command         | Description                   |
|---------------|-------------------------------|
| `npm run dev`    | Start dev server (hot reload) |
| `npm run build`  | Compile TypeScript            |
| `npm start`  | Run production build          |


## License
MIT

## 📬 Contact
- Yasser Fedsi - <a href="https://linkedin.com/in/yasser-fedsi">LinkedIn</a>
