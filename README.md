# Doctor Tracker — Clinical Administration & Analytics Portal

## Description
Doctor Tracker is a secure, full-stack clinical administration web application designed for healthcare administrators to manage doctors, assign and track patients, and monitor clinic workload through real-time visual analytics. Built with Next.js App Router and a standalone Express/MongoDB REST API, the platform emphasizes server-first security with `httpOnly` cookie authentication, URL-synchronized search and filtering, and clean data visualization.

---

## Live Links & Demo Credentials
- **Frontend Live URL:** `https://your-frontend-url.vercel.app`
- **Backend API URL:** `https://doctor-tracker-backend-v1.vercel.app`
- **Admin Email:** `admin@doctortracker.com`
- **Admin Password:** `your_demo_admin_password`

---

## Setup Guide

### Prerequisites
- Node.js `v20+`
- `pnpm` (or `npm` / `yarn`)
- Running instance of `doctor-tracker-backend-v1`

### Step-by-Step Local Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/webdiv-rakib/doctor-tracker-frontend-v1.git](https://github.com/webdiv-rakib/doctor-tracker-frontend-v1.git)
   cd doctor-tracker-frontend-v1
```
Install dependencies:

Bash
-pnpm install

Configure environment variables:
Copy .env.example to .env and fill in your backend API URL and secrets:

Bash
-cp .env.example .env


Run the development server:

Bash
-pnpm dev
Open http://localhost:3000 in your browser.

System Architecture

┌──────────────────────────┐       HTTPS / REST JSON        ┌────────────────────────────────┐
│   Next.js 16 Frontend    │ ─────────────────────────────► │   Express.js + TypeScript API  │
│  (App Router + RSC)      │   Authorization: Bearer <JWT>  │   (doctor-tracker-backend-v1)  │
│                          │ ◄───────────────────────────── │                                │
│  • proxy.ts Route Guard  │     Aggregated Stats / CRUD    │  • JWT Auth & Role Middleware  │
│  • httpOnly Cookie Store │                                │  • MongoDB Aggregation Pipeline│
│  • Server Actions        │                                │  • Compound & Text Indexes     │
└──────────────────────────┘                                └───────────────┬────────────────┘
                                                                            │ Mongoose ODM
                                                                            ▼
                                                            ┌────────────────────────────────┐
                                                            │        MongoDB Atlas           │
                                                            │  • Users   • Doctors • Patients│
                                                            └────────────────────────────────┘
