# 📋 HR AI Application — UI Blueprint

## 🌐 Pages & Features

### 1. **Login / Signup**

- **Features**
  - Google / Outlook email integration (OAuth)
  - Onboarding steps: connect email → set preferences

---

### 2. **Dashboard (Home)**

- **Components**
  - 📊 Stats Overview
    - New applications today
    - Shortlisted candidates
    - Pending reviews
  - 🔍 Quick Filters
    - By role, skill, source, etc.

---

### 3. **Applications Inbox**

- **Layout**
  - **Left Sidebar**
    - Job roles filter
    - Status filter (new, shortlisted, rejected, pending)
    - AI tags (e.g., _Java Developer_, _5+ years exp_, _MBA_)
  - **Main Area**
    - Applications list (rows/cards):
      - Candidate name
      - Email
      - Experience summary
      - AI score
    - Expandable preview for each application

---

### 4. **Candidate Details Page**

- **Components**
  - Resume Viewer (parsed + original attachment)
  - AI-generated Summary
    - Skills
    - Experience
    - Fit score
  - Timeline of interactions (emails, notes, status changes)
  - Actions:
    - ✅ Shortlist
    - ❌ Reject
    - 📅 Schedule Interview

---

### 5. **Job Positions Management**

- **Features**
  - List of open roles (title, dept, applicants count)
  - Create new job posting (for internal tracking)
  - Auto-link applications to roles

---

### 6. **Shortlist / Pipeline View**

- **UI Style: Kanban Board**
  - Columns:
    - New → Reviewed → Shortlisted → Interview → Hired → Rejected
  - Candidate cards = draggable items

---

### 7. **Reports & Insights**

- **Charts**
  - 📊 Pie Chart → Applicants by source (email/job board/referrals)
  - 📈 Line Chart → Applications trend over time
  - 📊 Bar Chart → Applicants per role
- Export options → CSV / PDF

---

### 8. **Settings**

- **Options**
  - Email integrations (connect Gmail/Outlook)
  - Notification preferences (Slack, email alerts)
  - Team management (multi-HR users)

---

## 🧩 Core Components

### Navigation

- **Navbar**

  - Logo + App name
  - Global search (by candidate name/email)
  - Profile & Settings dropdown

- **Sidebar**
  - Navigation links (Dashboard / Applications / Jobs / Shortlist / Reports)
  - Job role filters
  - AI tags filter

---

### Application Components

- **Application Card / Row**

  - Candidate name
  - Email
  - AI summary snippet
  - Applied role
  - Status badge (New, Shortlisted, etc.)
  - Date of application

- **Candidate Summary Panel**

  - Key skills
  - Years of experience
  - Education summary
  - Fit Score / AI badges
  - Resume preview + attachments

- **Kanban Board (Pipeline)**

  - Drag & drop candidate cards across stages

- **Reports Widgets**
  - Pie, bar, and line charts

---

## 🎨 UI Style Guidelines

- Clean **modern SaaS look** (inspired by Gmail + Notion + Linear)
- Light theme with **blue/green accents** for status badges
- Candidate cards = **compact but info-rich**
- Use **badges, tags, and AI highlights** for clarity
