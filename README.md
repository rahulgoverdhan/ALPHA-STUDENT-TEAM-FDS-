# Student Team Members Management Application

A complete MERN stack project to manage student team members with profile image upload.

## Project Structure

```text
student-team-members-management-application/
  backend/
    models/
    routes/
    uploads/
    server.js
  frontend/
    src/
      components/
      pages/
      services/
      App.jsx
  README.md
```

## Backend Setup

1. Open terminal in `backend` folder
2. Install dependencies:

```bash
npm install
```

3. Create `.env` from `.env.example` and set values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student-team-members
```

4. Start backend server:

```bash
npm run dev
```

## Frontend Setup

1. Open terminal in `frontend` folder
2. Install dependencies:

```bash
npm install
```

3. Create `.env` from `.env.example`:

```env
VITE_API_URL=http://localhost:5000
```

4. Start frontend:

```bash
npm run dev
```

## API Endpoints

- `POST /members` - Create member with image upload (`multipart/form-data`)
- `GET /members` - Fetch all members
- `GET /members/:id` - Fetch one member by ID

## Example API Usage

### POST `/members` form-data fields

- `name`: `Aarav Sharma`
- `role`: `Frontend Developer`
- `email`: `aarav@example.com`
- `details`: `Builds reusable UI components and manages React routing.`
- `image`: *(attach image file)*

### GET all members

```bash
curl http://localhost:5000/members
```

### GET one member

```bash
curl http://localhost:5000/members/<member_id>
```

## Sample Test Data

1. Name: `Aarav Sharma`
   - Role: `Frontend Developer`
   - Email: `aarav@example.com`
   - Details: `Handles React UI and component architecture.`

2. Name: `Meera Singh`
   - Role: `Backend Developer`
   - Email: `meera@example.com`
   - Details: `Builds APIs and integrates MongoDB models.`

3. Name: `Kabir Patel`
   - Role: `UI/UX Designer`
   - Email: `kabir@example.com`
   - Details: `Designs clean and accessible user experiences.`

## Notes

- Uploaded images are stored in `backend/uploads`.
- Images are served via static route: `http://localhost:5000/uploads/<filename>`.
- Frontend handles loading states, empty list state, and API errors.
- Backend includes validation and centralized error handling.
