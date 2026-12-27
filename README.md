# 🛡️ DESAS – Event Security Management System

![Python](https://img.shields.io/badge/Python-3.8+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-4.2-092E20?style=for-the-badge&logo=django&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)
![Twilio](https://img.shields.io/badge/Twilio-F22F46?style=for-the-badge&logo=Twilio&logoColor=white)

> **A comprehensive event security management platform built with Django that streamlines event registration, security personnel management, duty assignments, automated notifications, and digital ID card generation.**

---

# 📚 Table of Contents

* [About the Project](#-about-the-project)
* [Business Domain](#-business-domain)
* [Key Features](#-key-features)
* [Technology Stack](#-technology-stack)
* [Project Architecture](#-project-architecture)
* [System Workflow](#-system-workflow)
* [Project Structure](#-project-structure)
* [Authentication & Roles](#-authentication--roles)
* [Application Routes](#-application-routes)
* [Security Features](#-security-features)
* [License](#-license)

---

# 📖 About the Project

**DESAS (Dynamic Event Security Allocation System)** is a centralized event security management platform that connects **event organizers**, **security personnel**, and **administrators** on a single platform.

The system digitizes the complete security planning process—from event requests and guard registration to duty assignment, automated notifications, and PDF ID card generation.

DESAS replaces manual paperwork with a secure, role-based web application that improves coordination, transparency, and operational efficiency.

---

# 🏢 Business Domain

DESAS belongs to the **Event Management & Security Operations** domain.

It is designed for:

* 🎉 Event Organizers
* 👮 Police Officers
* 🛡 Security Guards
* 🎖 Commandos
* 🏛 Government Agencies
* 🏢 Private Security Companies
* 👨‍💼 System Administrators

---

# ✨ Key Features

## 👤 Role-Based Authentication

* Event Registrar Registration
* Security Guard Registration
* Administrator Portal
* Role-Based Dashboards
* Secure Session Management

---

## 📅 Event Management

* Create Event Requests
* Track Approval Status
* Event Reviews & Ratings
* Event PDF Reports
* Guard Requirement Calculation

---

## 🛡 Guard Management

* Security Guard Profiles
* Photo Upload
* CNIC Verification
* Experience Management
* Approval Workflow

---

## 📌 Duty Assignment

Administrators can:

* Assign Multiple Guards
* Track Assignment Status
* Guard Acceptance/Rejection
* Assignment History

---

## 📱 Automated Notifications

Integrated communication system supporting:

* Email Notifications
* SMS Notifications (Twilio)
* Message Logging
* Status Change Alerts

---

## 🪪 Digital Guard ID Cards

Automatically generates professional ID cards containing:

* Guard Photo
* Personal Information
* QR Code
* Organization Details
* Downloadable PDF

---

## 📄 PDF Generation

Generate:

* Event Reports
* Guard Duty History
* Guard ID Cards

---

## 🌐 Dynamic Footer CMS

Includes a mini CMS for managing:

* Footer Sections
* Footer Links
* Privacy Policy
* Terms & Conditions
* Dynamic Information Pages

---

# 🛠 Technology Stack

## Backend

| Technology    | Purpose               |
| ------------- | --------------------- |
| Python 3.x    | Backend Language      |
| Django 4.2    | Web Framework         |
| Django ORM    | Database ORM          |
| SQLite        | Development Database  |
| Twilio API    | SMS Notifications     |
| Pillow        | Image Processing      |
| ReportLab     | Guard ID Card PDFs    |
| xhtml2pdf     | Event Report PDFs     |
| qrcode        | QR Code Generation    |
| python-dotenv | Environment Variables |

---

## Frontend

| Technology         | Purpose                  |
| ------------------ | ------------------------ |
| Django Templates   | Server-Side Rendering    |
| Bootstrap 5        | Responsive UI            |
| Crispy Forms       | Bootstrap Form Rendering |
| HTML5              | Structure                |
| CSS3               | Styling                  |
| Vanilla JavaScript | Client-side Interactions |

---

# 🏗 Project Architecture

DESAS follows a **Monolithic Django Model-Template-View (MTV)** architecture.

```text
Browser
    │
HTTP Request
    │
    ▼
Django Views
    │
 ┌──────────────┬──────────────┐
 │              │              │
Models      Templates      Business Logic
 │              │              │
 └──────────────┴──────────────┘
             SQLite Database
```

The application uses Server-Side Rendering (SSR), where Django renders complete HTML pages before sending them to the browser.

---

# 🔄 System Workflow

```text
Registrar Registers
        │
        ▼
Create Event Request
        │
        ▼
Admin Reviews Event
        │
        ▼
Approve / Reject
        │
        ▼
Guard Registration
        │
        ▼
Admin Approves Guards
        │
        ▼
Assign Guards to Event
        │
        ▼
Email & SMS Notifications
        │
        ▼
Guard Accepts Assignment
        │
        ▼
Generate PDF Reports & ID Cards
```

---

# 📁 Project Structure

```text
desas/
│
├── event_security/
│   ├── event_security/
│   ├── accounts/
│   ├── core/
│   ├── events/
│   ├── guards/
│   ├── footer/
│   ├── templates/
│   ├── static/
│   ├── media/
│   └── manage.py
│
├── requirements.txt
├── README.md
└── .gitignore
```

---

# 👥 Authentication & Roles

DESAS implements Role-Based Access Control (RBAC).

### Administrator

* Approve Events
* Approve Guards
* Assign Duties
* View All Records
* Manage Users

### Event Registrar

* Register Account
* Create Events
* Track Event Status
* Review Completed Events

### Security Guard

* Register Profile
* Upload Photograph
* Accept or Reject Assignments
* Download Digital ID Card
* View Duty History

---

# 🌐 Application Routes

| Route                                 | Method     | Description              | Auth     |
| ------------------------------------- | ---------- | ------------------------ | -------- |
| `/accounts/register/event-registrar/` | GET / POST | Register Event Organizer | ❌        |
| `/accounts/register/security-guard/`  | GET / POST | Register Security Guard  | ❌        |
| `/accounts/login/`                    | GET / POST | User Login               | ❌        |
| `/events/add/`                        | GET / POST | Create Event             | ✅        |
| `/events/<id>/`                       | GET        | Event Details            | ✅        |
| `/events/<id>/approve/`               | POST       | Approve Event            | 👑 Admin |
| `/guards/assign-duty/`                | POST       | Assign Guards            | 👑 Admin |
| `/guards/id-card/download/`           | GET        | Download Guard ID Card   | ✅        |

---

# 🛡 Security Features

* Role-Based Access Control (RBAC)
* Custom Authorization Decorators
* CSRF Protection
* Secure Django Sessions
* Admin/User Session Separation
* IDOR Protection
* File Upload Validation
* Image Size Validation
* File Extension Validation
* Environment Variable Configuration
* Automatic HTML Escaping
* Communication Audit Logs

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

Your support helps improve the project and encourages future development.

---

**Built with ❤️ using Django, Bootstrap, Twilio, ReportLab, and Python.**


