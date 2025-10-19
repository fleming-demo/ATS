# 🧭 Application Tracking System (ATS 2.0)

## 🧩 Problem Statement
Many application tracking systems provide automated updates via APIs, but not all applications are supported.  
For example:  
- **Technical role applications** → Automated tracking via APIs.  
- **Non-technical role applications** → Manual tracking required.

This project aims to build a **unified application tracking platform** that enables:
1. **Applicants** to submit and track interview applications.
2. **Bot Mimic** to simulate automated tracking for technical roles.
3. **Admins** to manage non-technical applications manually.
4. **Full traceability** of all actions, updates, and comments.

---

## ⚙️ Tech Stack

| Layer | Technology | Description |
|-------|-------------|-------------|
| **Frontend** | React.js + Vite | Component-based UI, responsive design |
| **State Management** | Redux Toolkit / Context API | Manage authentication & dashboard data |
| **UI Library** | Tailwind CSS / Material UI | Clean, mobile-first layout |
| **Charts & Visualization** | Recharts / Chart.js | For dashboard metrics and progress tracking |
| **Backend** | Node.js + Express.js | REST API with modular routes |
| **Database** | MongoDB (Mongoose) | Application data, users, logs, and comments |
| **Authentication** | JWT (JSON Web Token) | Role-based login and authorization |
| **Automation Simulation** | Node Cron / Custom Bot Service | Mimic API-based automated updates |
| **API Documentation** | Swagger UI / Postman Collection | Detailed documentation for backend routes |
| **Deployment** | Vercel (Frontend) + Render / Railway (Backend) | Cloud hosting and CI/CD ready |
| **Version Control** | Git + GitHub | Code collaboration and submission |

---

## 🧑‍💻 User Roles & Access Flow

### 1. Applicant
- Register & login using email/password.
- Create new applications for different roles.
- View application status, update history, and comments.
- Dashboard displays stats and insights (e.g., total applications, success rate).

### 2. Bot Mimic (Automated)
- Simulates human-like updates for **technical roles** only.
- Progresses applications automatically through workflow:
- Adds timestamped comments and logs.
- Can be triggered **on-demand** or **scheduled** via Node Cron.
- Displays automation insights on its dashboard.

### 3. Admin
- Manages **non-technical role** applications.
- Creates new roles for accepting applications.
- Manually updates application statuses and adds comments.
- Full visibility of applicant activity logs and traceability.
- Dashboard displays metrics: total applications, pending vs processed, etc.

---

## 🔁 User Flow

```text
                       ┌─────────────────────┐
                       │      Login Page     │
                       └─────────┬───────────┘
                                 │
             ┌───────────────────┼───────────────────┐
             │                   │                   │
             ▼                   ▼                   ▼
      ┌─────────────┐     ┌───────────────┐     ┌──────────────┐
      │   Applicant  │     │   Bot Mimic    │     │     Admin     │
      └──────┬──────┘     └──────┬────────┘     └──────┬───────┘
             │                   │                      │
 Create / Track Apps      Auto-update Tech Roles    Manage Non-Tech Apps
             │                   │                      │
             ▼                   ▼                      ▼
      ┌─────────────────────────────────────────────────────────┐
      │                 Application Activity Log                │
      │     (Timestamp, Role, Status, Comments, History)        │
      └─────────────────────────────────────────────────────────┘
                                 │
                                 ▼
                      ┌─────────────────────┐
                      │  Dashboard View     │
                      │ Charts, Stats, Logs │
                      └─────────────────────┘
📦 ats-system
 ┣ 📂 backend
 ┃ ┣ 📂 config
 ┃ ┣ 📂 controllers
 ┃ ┣ 📂 models
 ┃ ┣ 📂 routes
 ┃ ┣ 📂 middleware
 ┃ ┗ 📜 server.js
 ┣ 📂 frontend
 ┃ ┣ 📂 src
 ┃ ┃ ┣ 📂 components
 ┃ ┃ ┣ 📂 pages
 ┃ ┃ ┣ 📂 hooks
 ┃ ┃ ┣ 📂 redux
 ┃ ┃ ┗ 📜 main.jsx
 ┣ 📜 README.md
 ┣ 📜 package.json
 ┣ 📜 .env.example
 ┗ 📜 postman_collection.json
