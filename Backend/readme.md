# Doctor Appointment Booking System — Backend API

A modular **FastAPI** backend for a full-stack clinical appointment booking platform. It supports role-based clinic operations, doctor discovery with photo uploads, reusable weekly schedules with dynamic slot calculation, conflict-free appointment booking, verified multi-criteria reviews, and a database-grounded AI symptom triage assistant powered by Groq.

## Key Features

* **JWT Authentication & Role-Based Access Control (RBAC):** `bcrypt` password hashing, `HS256` JWT bearer tokens (60-minute expiry), and strict role enforcement across `admin`, `doctor`, `receptionist`, and `patient`.
* **Doctor Directory & Image Uploads:** Atomic `User` + `Doctor` onboarding (`db.flush()` + single commit), multi-filter search (`name`, `specialty`, `location`, `max_fee`, `is_available`), cancellation fee enforcement, and local image uploads served at `/uploads/doctors/`.
* **Weekly Schedules & Dynamic Slot Engine:** Reusable `DayOfWeek` (`mon`–`sun`) templates with full CRUD and on-demand open slot generation that automatically excludes past times and active bookings.
* **Conflict-Free Appointments & Visit Lifecycle:** 4-layer booking validation, overlap prevention (`409 Conflict`), 5 visit statuses (`CONFIRMED` → `CHECKED_IN` → `IN_CONSULTATION` → `COMPLETED` / `CANCELLED`), instant slot release on cancel/reschedule, `prescription_notes`, and role-scoped dashboard stats.
* **Verified Multi-Criteria Reviews:** 1-to-1 link to `COMPLETED` appointments scoring 4 criteria (`communication`, `behavior`, `punctuality`, `treatment_effectiveness`, 1–5 stars) with automatic SQL recalculation of `doctor.rating` and `doctor.reviews_count` on create, edit, and delete.
* **AI Symptom Triage Assistant:** Powered by Groq JSON mode (`openai/gpt-oss-20b`) grounded in live available clinic doctors, emergency red-flag detection (`is_emergency`), persistent `ChatSession` and `ChatMessage` history, and an automatic local keyword fallback.

## Tech Stack

* **Framework:** FastAPI + Uvicorn
* **ORM & Migrations:** SQLAlchemy 2.0 (`Mapped` / `mapped_column`, `DeclarativeBase`) + Alembic
* **Validation:** Pydantic v2
* **Security:** `bcrypt`, `PyJWT` (`HS256`), OAuth2 Password Bearer
* **AI Integration:** `groq` Python SDK
* **Configuration:** `python-dotenv`

## Project Structure

```text
backend/
├── alembic/
│   ├── versions/
│   └── env.py
├── router/
│   ├── __init__.py
│   ├── auth.py          # Register, login, token, me, change-password, admin user management
│   ├── doctors.py       # Doctor CRUD, multi-filter search, image upload
│   ├── schedules.py     # Weekly schedule CRUD & dynamic open slot engine
│   ├── appointments.py  # Book, list, details, reschedule, status/prescriptions, stats
│   ├── reviews.py       # 4-criteria reviews CRUD & automatic doctor rating sync
│   └── chat.py          # Groq AI symptom triage & persistent chat sessions
├── schemas/
│   ├── __init__.py
│   ├── user.py
│   ├── doctor.py
│   ├── appointment.py
│   ├── review.py
│   └── chat.py
├── uploads/
│   └── doctors/         # Auto-created at runtime (add uploads/ to .gitignore)
├── alembic.ini
├── database.py
├── models.py
├── seed.py
├── main.py
└── .env
```

## Environment Variables

Create a `.env` file in the backend root:

```env
DATABASE_URL=sqlite:///./clinic.db
SECRET_KEY=replace-with-a-strong-random-secret
USE_CREATE_ALL=false

# Optional seed overrides
ADMIN_EMAIL=admin@clinic.com
ADMIN_PASSWORD=admin123

# Groq AI Assistant (https://console.groq.com/keys)
GROQ_API_KEY=gsk_your_api_key_here
GROQ_MODEL=openai/gpt-oss-20b
```

## Setup & Installation

### 1. Install Dependencies

Using **uv**:
```bash
uv sync
# or install core packages manually:
uv add "fastapi[standard]" sqlalchemy alembic python-dotenv bcrypt pyjwt groq python-multipart
```

Using **pip**:
```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install "fastapi[standard]" sqlalchemy alembic python-dotenv bcrypt pyjwt groq python-multipart
```

### 2. Run Database Migrations

```bash
alembic upgrade head
```

Whenever you update `models.py`:
```bash
alembic revision --autogenerate -m "describe your change"
alembic upgrade head
```

### 3. Seed Sample Data

```bash
python seed.py
```

This creates 1 Admin, 1 Receptionist, 2 Patients, 6 Doctors (with weekly schedules and photos), 5 Appointments (upcoming + completed with `prescription_notes`), and 2 Multi-Criteria Reviews.

### 4. Start the Development Server

```bash
uvicorn main:app --reload
```

* **API Base URL:** `http://127.0.0.1:8000`
* **Interactive Swagger UI:** `http://127.0.0.1:8000/docs`
* **ReDoc:** `http://127.0.0.1:8000/redoc`

## Seeded Test Credentials

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **Admin** | System Admin | `admin@clinic.com` | `admin123` |
| **Receptionist** | Farzana Akter | `receptionist@clinic.com` | `reception123` |
| **Patient** | Tanvir Hasan | `patient1@clinic.com` | `patient123` |
| **Patient** | Mim Chowdhury | `patient2@clinic.com` | `patient123` |
| **Doctor** | Dr. Sajid Mahmud (Neurology) | `sajid@clinic.com` | `doctor123` |
| **Doctor** | Dr. Arif Mahmud (Neurology) | `arif@clinic.com` | `doctor123` |
| **Doctor** | Dr. Moniruzzaman Khan (Neurology) | `monir@clinic.com` | `doctor123` |
| **Doctor** | Dr. Wasiur Rahman (Neurology) | `wasiur@clinic.com` | `doctor123` |
| **Doctor** | Dr. Nusrat Jahan (Dermatology) | `nusrat@clinic.com` | `doctor123` |
| **Doctor** | Dr. Sabrina Rahman (Cardiology) | `sabrina@clinic.com` | `doctor123` |

## API Endpoints Reference

### Auth (`/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a new patient account |
| `POST` | `/auth/login` | Public | Authenticate and receive JWT + user profile |
| `POST` | `/auth/token` | Public | OAuth2 form login for Swagger UI |
| `GET` | `/auth/me` | Authenticated | Get currently logged-in user profile |
| `POST` | `/auth/change-password` | Authenticated | Change current user's password |
| `POST` | `/auth/users` | Admin | Create a user (`patient`, `receptionist`, or `admin`) |
| `GET` | `/auth/users` | Admin | List all registered users |

### Doctors (`/doctors`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/doctors` | Admin | Atomically create doctor login and clinical profile |
| `GET` | `/doctors` | Public | List and filter by `name`, `specialty`, `location`, `max_fee`, `is_available` |
| `GET` | `/doctors/{doctor_id}` | Public | View full doctor profile including weekly `schedules` |
| `PUT` | `/doctors/{doctor_id}` | Admin | Update doctor profile, fee, cancellation policy, and availability |
| `POST` | `/doctors/{doctor_id}/image` | Admin, Owning Doctor | Upload/update profile image (`.jpg`, `.jpeg`, `.png`, `.webp`) |
| `DELETE` | `/doctors/{doctor_id}` | Admin | Delete doctor, linked appointments, and user account |

### Schedules & Slots (`/doctors`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/doctors/{doctor_id}/schedule` | Public | View doctor's weekly schedule |
| `PUT` | `/doctors/{doctor_id}/schedule` | Admin, Owning Doctor | Replace full weekly schedule |
| `POST` | `/doctors/{doctor_id}/schedule` | Admin, Owning Doctor | Add a single weekday schedule |
| `PATCH` | `/doctors/{doctor_id}/schedule/{schedule_id}` | Admin, Owning Doctor | Update a single scheduled day |
| `DELETE` | `/doctors/{doctor_id}/schedule/{schedule_id}` | Admin, Owning Doctor | Delete a single scheduled day |
| `GET` | `/doctors/{doctor_id}/slots` | Public | Compute open bookable time slots for `?target_date=YYYY-MM-DD` |

### Appointments (`/appointments`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/appointments` | Patient, Admin, Receptionist | Book an open slot (Admin/Receptionist pass `patient_id`) |
| `GET` | `/appointments/my-appointments` | Authenticated | Role-scoped list (own for Patient/Doctor; all for Admin/Receptionist) |
| `GET` | `/appointments/stats` | Admin, Doctor | Clinic-wide stats for Admin; personal stats for Doctor |
| `GET` | `/appointments/{appointment_id}` | Role-scoped | View single appointment details with nested patient and doctor info |
| `PATCH` | `/appointments/{appointment_id}/reschedule` | Owning Patient, Admin, Receptionist | Move a `CONFIRMED` booking to a new valid slot |
| `PATCH` | `/appointments/{appointment_id}/status` | Patient (cancel), Owning Doctor, Admin, Receptionist | Update visit status and save `prescription_notes` |

### Reviews (`/reviews`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/reviews` | Owning Patient | Submit a 4-criteria review for a `COMPLETED` appointment |
| `GET` | `/reviews/doctor/{doctor_id}` | Public | List all reviews for a doctor (newest first) |
| `GET` | `/reviews` | Admin | List all clinic reviews for moderation |
| `PATCH` | `/reviews/{review_id}` | Author Patient, Admin | Edit review scores/comment and recalculate doctor rating |
| `DELETE` | `/reviews/{review_id}` | Author Patient, Admin | Delete review and recalculate doctor rating |

### AI Assistant (`/chat`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/chat/recommend-doctor` | Authenticated | Send symptoms, persist messages, and return matched `DoctorResponse` cards |
| `GET` | `/chat/sessions` | Authenticated | List current user's chat sessions |
| `GET` | `/chat/sessions/{session_id}` | Authenticated | Retrieve full message history for a session |
| `DELETE` | `/chat/sessions/{session_id}` | Authenticated | Delete a chat session and its messages |

## Database Schema Overview

| Table | Key Columns & Relationships |
| :--- | :--- |
| `users` | `id`, `name`, `email` (unique), `password_hash`, `phone`, `role` (`UserRole`), `is_active` |
| `doctors` | `id`, `user_id` (unique FK → `users`), `name`, `email`, `specialty`, `location`, `experience_years`, `rating`, `reviews_count`, `free_cancellation`, `cancellation_fee`, `consultation_fee`, `image_url`, `is_available` |
| `doctor_schedules` | `id`, `doctor_id` (FK → `doctors`), `day_of_week` (`DayOfWeek`), `start_time`, `end_time`, `slot_duration_minutes`, `is_active` |
| `appointments` | `id`, `patient_id` (FK → `users`), `doctor_id` (FK → `doctors`), `appointment_date`, `start_time`, `end_time`, `status` (`AppointmentStatus`), `notes`, `prescription_notes` |
| `reviews` | `id`, `appointment_id` (unique FK → `appointments`), `patient_id`, `doctor_id`, `communication`, `behavior`, `punctuality`, `treatment_effectiveness`, `rating`, `comment` |
| `chat_sessions` | `id`, `user_id` (FK → `users`), `title`, `created_at` |
| `chat_messages` | `id`, `session_id` (FK → `chat_sessions`), `role`, `content`, `recommended_specialty`, `is_emergency`, `created_at` |
