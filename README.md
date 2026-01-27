
# VM Service Control Panel

> Agent-based Linux service management via a secure web UI  
> **No SSH. No root login. Least-privilege by design.**

---

## 🧭 High-Level Layout

```
┌──────────────┐
│   Frontend   │  React + Vite
│  (Dashboard) │
└──────┬───────┘
       │ HTTP
       ▼
┌──────────────┐
│  Control     │  Flask (Control Plane)
│  Backend     │
└──────┬───────┘
       │ HTTP
       ▼
┌──────────────┐
│   VM Agent   │  Flask (Execution Plane)
│  (vmagent)   │
└──────┬───────┘
       │ sudo (restricted)
       ▼
┌──────────────┐
│  systemctl   │
│  Linux svc   │
└──────────────┘
```

---

## ✨ What This Project Does

- Provides **web-based control** of Linux services
- Uses an **agent inside the VM** for execution
- Enforces **least-privilege sudo rules**
- Mirrors **real DevOps / platform tooling patterns**

---

## 🧩 Components

### Frontend (React)
- Service cards with live status
- Start / Stop actions
- Loading state to prevent double clicks
- Auto polling every few seconds

### Backend (Control Plane)
- Validates requests
- Talks only to the VM agent
- No direct system access

### VM Agent (Execution Plane)
- Runs as a dedicated user: `vmagent`
- Executes **whitelisted systemctl commands only**
- No shell access exposed

---

## 🔐 Security Model

```
User
 ↓
UI (no privileges)
 ↓
Backend (no system access)
 ↓
Agent (restricted sudo)
 ↓
systemctl (whitelisted)
```

- No SSH from browser
- No root execution
- sudo limited to:
  - `systemctl start <service>`
  - `systemctl stop <service>`
  - `systemctl status <service>`

---

## 🛠 Tech Stack

**Frontend**
- React
- Vite
- Fetch API

**Backend**
- Python
- Flask
- Flask-CORS

**VM Agent**
- Python
- Flask
- systemctl
- sudo (NOPASSWD, restricted)

---

## ⚙️ Example Managed Services

- cron
- docker
- nginx

> Services are configurable via a whitelist.

---

## 🔁 Request Flow

1. User clicks Start / Stop
2. Frontend calls backend API
3. Backend forwards request to VM agent
4. Agent runs systemctl
5. Status is returned and updated in UI

---

## 🎥 Demo

Demo video shows:
- Live service status
- Start / stop actions
- Real-time polling updates

---

## 🎯 Why This Project

This is **not a CRUD demo**.

It focuses on:
- Safe remote operations
- Infrastructure-style architecture
- Clear separation of responsibility
- Production-aligned design decisions

---

## 📌 Notes

This project is for learning and demonstration purposes.  
It intentionally avoids overengineering while following real-world patterns.

---

**Built with focus on safety, clarity, and infrastructure thinking.**
