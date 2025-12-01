  # Car Rent Project 


📘 Car Rent Project — Full Stack Application
          A complete car rental management system built using:

        Frontend: React.js
        Backend: Java Servlets (JSP/Servlet), JDBC, MySQL


🚗 Features

User Features

  .Browse cars available for rent
  .View car details (image, model, type, fuel, location, price)
  .Book a car with pickup/return date
  .View booking history
  .Cancel booking
  .Upload profile picture
  .Login / Signup


Admin Features
  .Add cars
  .Delete cars
  .Update car availability
  .Manage bookings



🛠 Tech Stack

 Frontend
 
  .React.js
  .React Router
  .Context API
  .CSS modules
  .Fetch API

 Backend

  .Java Servlets
  .JDBC
  .MySQL Database
  .Tomcat 10
  .Gson




Car Rent Project/
│
├── frontend/                     # React App
│   ├── public/
│   ├── src/
│   ├── package.json
│
├── backend/                      # Java Application
│   ├── src/
│   │   ├── main/java/
│   │   │   └── User/
│   │   │       ├── StoreCar.java
│   │   │       ├── BookedCar.java
│   │   │       ├── ManageCar.java
│   │   │       ├── MyBooking.java
│   ├── src/main/webapp/
│   │   ├── WEB-INF/
│   │   ├── images/
│
├── .gitignore
└── README.md



🚀 How to Run the Project

  Run Frontend (React)

  cd frontend
  yarn install
  yarn start

  Runs on http://localhost:3000



  Run Backend (Java Servlets)

  Open backend in Eclipse
  Add server → Apache Tomcat 10
  Add project to server
  Start server


✔ Environment Setup

  Database Setup
  Create a MySQL database:

  CREATE DATABASE car_rent;
  and carete table users 



📌 Git Ignore Setup

  frontend/node_modules/
  frontend/build/

  backend/build/
  backend/bin/
  backend/.settings/
  backend/.classpath
  backend/.project

