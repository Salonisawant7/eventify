# Eventify - Event Booking & Ticketing Platform

## 📌 Project Overview

**Eventify** is a full-stack Event Booking & Ticketing Platform that allows users to discover, register for, and manage events seamlessly.

The platform supports three main user roles:

* **Attendee** – Browse events, book tickets, and manage registrations.
* **Organizer** – Create, update, and manage events.
* **Admin** – Manage users, monitor events, and oversee platform activities.

## ✨ Features

### 👤 Attendee Features

* Browse and explore events
* View detailed event information
* Register and book tickets
* View registered events
* Receive event notifications and reminders
* Submit ratings and feedback

### 🎯 Organizer Features

* Create new events
* Update event details
* Cancel events
* Manage event registrations
* View attendee lists
* Track event registrations

### 🛡️ Admin Features

* Manage user accounts
* Activate or suspend users
* Monitor and manage events
* Oversee platform activities
* Access analytics and reports

## 🛠️ Tech Stack

### Frontend

* Angular
* TypeScript
* HTML
* CSS

### Backend

* Java
* Spring Boot
* Spring Data JPA
* Hibernate
* RESTful APIs

### Database

* MySQL

### Tools

* Git & GitHub
* Maven
* Postman
* VS Code
* Eclipse

## 📂 Project Structure

```text
Eventify/
│
├── Backend/                 # Spring Boot Backend
│   ├── src/
│   └── pom.xml
│
├── Frontend/                # Angular Frontend
│   ├── src/
│   └── package.json
│
└── README.md
```

## ⚙️ Backend Setup

1. Navigate to the backend folder:

```bash
cd Backend
```

2. Configure the MySQL database in:

```text
src/main/resources/application.properties
```

3. Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

Or run the main Spring Boot application directly from Eclipse or your preferred IDE.

## 💻 Frontend Setup

1. Navigate to the frontend folder:

```bash
cd Frontend
```

2. Install dependencies:

```bash
npm install
```
3. Start the Angular application:

```bash
npm start
```
Or:

```bash
ng serve
```

4. Open:

```text
http://localhost:4200
```

## 🔗 Architecture

```text
Angular Frontend
       ↓
RESTful APIs
       ↓
Spring Boot
       ↓
Service Layer
       ↓
Repository / JPA
       ↓
MySQL Database
```
## 🧪 Testing

* Unit Testing using JUnit
* API Testing using Postman

## 👩‍💻 Author

**Saloni Sawant**

GitHub: `https://github.com/Salonisawant7`
⭐ If you like this project, feel free to star the repository!
