# EyeROV Equipment Tracker

A full-stack equipment management application developed as a **take-home assignment for EyeROV**. Built to demonstrate full-stack development, REST API design, database integration, and real-time communication.

## Features

- Add, view, edit, and delete equipment.
- Track equipment status: Available, In Use, and Maintenance.
- Real-time updates across multiple browser tabs using WebSockets.
- REST API powered by FastAPI.
- PostgreSQL database for persistent storage.
- Docker Compose setup for running the entire application.

## Tech Stack

- **Frontend:** React, Vite
- **Backend:** Python, FastAPI, SQLAlchemy
- **Database:** PostgreSQL
- **Real-time:** WebSockets
- **Deployment:** Docker, Docker Compose

## Run with Docker

**Prerequisites:** Docker Desktop installed and running.

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/eyerov-equipment-tracker.git
   cd eyerov-equipment-tracker
   ```

2. Configure the required environment variables in a root `.env` file.

3. Start the application:

   ```bash
   docker compose up --build -d
   ```

4. Open the application:

   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## Stop the Application

```bash
docker compose down
```

To remove the database volume and all stored data:

```bash
docker compose down -v
```