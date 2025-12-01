# 📘 Car Rent Project — Full Stack Car Rental System

A complete **Car Rental Management System** built using **React.js**, **Java Servlets (JSP/Servlet)**, **JDBC**, and **MySQL**.  
This system provides all essential features for users to browse and book cars, and for admins to manage vehicles and bookings.

---

## 🚗 Features

### 👤 User Features
- Browse all available cars  
- View car details (image, model, type, fuel, location, price)  
- Book a car with pickup & return dates  
- View booking history  
- Cancel bookings  
- Upload profile picture  
- Login / Signup  

### 🛠 Admin Features
- Add new cars  
- Delete cars  
- Update car availability  
- Manage all user bookings  

---

## 🛠 Tech Stack

### **Frontend**
- React.js  
- React Router  
- Context API  
- CSS Modules  
- Fetch API  

### **Backend**
- Java Servlets  
- JSP  
- JDBC  
- MySQL  
- Tomcat 10  
- Gson (for JSON processing)

---

## 📁 Project Folder Structure

```
Car-Rent-Project/
│
├── frontend/                          # React Frontend
│   ├── public/
│   │   ├── index.html
│   │   └── assets/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── styles/
│   │   └── App.js
│   │
│   ├── package.json
│   └── README.md
│
├── backend/                           # Java Servlet Backend
│   ├── src/
│   │   └── main/java/
│   │       └── User/
│   │           ├── StoreCar.java
│   │           ├── BookedCar.java
│   │           ├── ManageCar.java
│   │           ├── MyBooking.java
│   │           ├── LoginUser.java
│   │           ├── RegisterUser.java
│   │           └── DatabaseConnection.java
│   │
│   └── src/main/webapp/
│       ├── WEB-INF/
│       │   ├── web.xml
│       ├── images/
│       └── index.jsp
│
├── database/
│   ├── car_rent.sql
│
├── .gitignore
└── README.md
```

---





---

## 🚀 How to Run the Project

### ▶ Run Frontend (React)

```
cd frontend
yarn install
yarn start
```

Frontend runs at: **http://localhost:3000**

---

### ▶ Run Backend (Java Servlets)

1. Open `backend` folder in **Eclipse**  
2. Add a server → **Apache Tomcat 10**  
3. Add backend project to Tomcat  
4. Start the server  

Backend runs at: **http://localhost:8080**

---

## 📌 .gitignore Setup

```
# Frontend
frontend/node_modules/
frontend/build/

# Backend
backend/bin/
backend/build/
backend/.settings/
backend/.classpath
backend/.project

# OS
*.log
.DS_Store
```

---

## 📄 License
Open-source for learning and development purposes.
