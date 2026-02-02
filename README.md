# Healthcare Management System (MERN)

A simplified Healthcare Management System with Role-Based Access Control (Admin, Doctor, Patient).

## Prerequisites
1.  **Node.js** (v14+)
2.  **MySQL Server** (Running locally on port 3306)

## Database Setup
1.  Navigate to `backend/` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables:
    - Edit `.env` file (already created). Ensure `DB_PASS` matches your MySQL root password.
4.  Run Migrations (if not already done):
    ```bash
    npx sequelize-cli db:create
    npx sequelize-cli db:migrate
    ```

## Running the Application

### Backend
1.  Open a terminal in `backend/`:
    ```bash
    npm run dev
    ```
    - Server runs on `http://localhost:5000`

### Frontend
1.  Open a new terminal in `frontend/`:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    - Application runs on `http://localhost:5173` (or similar).

## Usage
1.  **Register** as a **Patient**. Login and book appointments.
2.  **Register** as a **Doctor**. Note: Login will be blocked until Admin verifies the account.
3.  **Login** as **Admin** (Use a seed script or manually update a user's role in DB to 'admin').
    - Go to Admin Dashboard to **Verify** doctors.
4.  **Doctor Flow**: Login (after verification), view appointments, confirm/complete them, add prescriptions.
5.  **Patient Flow**: View appointment status and prescriptions.

## Tech Stack
-   **Frontend**: React (Vite), TailwindCSS, Axios
-   **Backend**: Node.js, Express, Sequelize (MySQL)
-   **Auth**: JWT, Bcrypt
