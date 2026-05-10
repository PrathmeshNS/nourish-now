# NourishNow

**NourishNow** is a comprehensive, full-stack web application aimed at bridging the gap between surplus food and those in need. It serves as a unified platform that connects **Hotels and Restaurants** with **Non-Governmental Organizations (NGOs)** to facilitate the seamless donation and distribution of excess meals, ultimately reducing food waste and combating hunger.

## 🌟 Key Features

The platform offers distinct, tailored experiences for three types of users:

### 1. Hotel & Restaurant Dashboard
- **Profile Management:** Hotels can register, upload profile details, and verify their organization.
- **Meal Listings:** Seamlessly list surplus meals specifying the quantity, type, and preparation details.
- **Order Management:** View orders booked by NGOs and track the status of current requests.
- **Donation History:** Keep a comprehensive log of all successfully donated meals for internal tracking and CSR (Corporate Social Responsibility) reporting.

### 2. NGO Dashboard
- **Profile Management:** NGOs can register and verify their credentials on the platform.
- **Browse Available Food:** Browse a real-time feed of available meals listed by nearby verified hotels.
- **Book Meals:** Request specific meal quantities based on immediate requirements.
- **Track History:** Review a complete history of received meals and distributions.

### 3. Admin Dashboard
- **Centralized Management:** Admins have a panoramic view of the entire platform's activity.
- **Verification System:** Review and approve (or reject) new registrations for both NGOs and Hotels to maintain platform integrity.
- **Global Meal Tracking:** Monitor all available meals and oversee the full history of transactions between hotels and NGOs.

## 🏗️ Technology Stack

- **Frontend:** Angular, TypeScript, Angular Material, Bootstrap
- **Backend:** Java, Spring Boot, Spring Security, RESTful APIs
- **Database:** (Configured via Spring Boot, e.g., MySQL or PostgreSQL)

## 📂 Project Structure

The repository is structured into two main directories:
- **`backend/`**: A Java Spring Boot application providing the backend REST APIs.
- **`frontend/`**: An Angular web application that serves the interactive UI for all users.

---

## 🛠️ Setup & Installation

### Prerequisites
- **Java Development Kit (JDK)** 17 or higher
- **Node.js** (v18 or v20+ recommended)
- **Angular CLI** (v16+)

### Backend Setup (Spring Boot)

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Build the project using Maven:
   ```bash
   ./mvnw clean install      # (Use mvnw.cmd on Windows)
   ```
3. Run the application:
   ```bash
   ./mvnw spring-boot:run    # (Use mvnw.cmd on Windows)
   ```
   *The backend REST API will run on `http://localhost:8080`.*

### Frontend Setup (Angular)

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the necessary Node dependencies. *(Note: Using `--legacy-peer-deps` is recommended to prevent any dependency conflict errors).*
   ```bash
   npm install --legacy-peer-deps
   ```
3. Start the Angular development server:
   ```bash
   npm start
   ```
   *The web application will be accessible in your browser at `http://localhost:4200/`.*
