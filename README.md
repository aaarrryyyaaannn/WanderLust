# Wanderlust – Airbnb Inspired Property Listing Platform

## Overview

Wanderlust is a full-stack property listing platform inspired by Airbnb. The application allows users to browse accommodations, create property listings, upload images, leave reviews, and manage their accounts through a secure authentication system.

The project was built to gain hands-on experience with backend development, authentication, database design, server-side rendering, and RESTful application architecture.

---

## Features

### User Authentication

* User Registration
* User Login
* Session-based Authentication
* Passport.js Integration
* Protected Routes

### Property Listings

* Create Listings
* View Listings
* Edit Listings
* Delete Listings
* Property Details Page

### Reviews System

* Add Reviews
* Delete Reviews
* Property-specific Reviews

### Image Uploads

* Cloudinary Integration
* Image Storage Management
* Multer File Upload Handling

### User Experience

* Flash Messages
* Form Validation
* Server-side Rendering using EJS
* Responsive UI Components

---

## Technology Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* Passport.js
* Passport Local Strategy
* Express Session

### Frontend

* EJS
* EJS-Mate

### File Uploads

* Multer
* Cloudinary
* Multer Storage Cloudinary

### Validation

* Joi

---

## Architecture

The application follows an MVC-inspired architecture.

```text
Client
   |
   v
Express Routes
   |
   v
Controllers
   |
   v
Models (MongoDB)
   |
   v
Database
```

---

## Key Learning Outcomes

Through this project I gained practical experience with:

* RESTful API Design
* MVC Architecture
* Authentication & Authorization
* Session Management
* MongoDB Data Modeling
* File Upload Handling
* Cloudinary Integration
* Server-side Rendering
* Error Handling Middleware
* Form Validation

---

## Project Structure

```text
wanderlust
|
├── models
├── controllers
├── routes
├── views
├── public
├── middleware
├── utils
├── init
├── app.js
└── package.json
```

---

## Future Improvements

* Property Search & Filtering
* Maps Integration
* Booking System
* Wishlist Feature
* Payment Gateway Integration
* Real-time Notifications
* Role-based Access Control

---

## Screenshots

Add screenshots of:

* Home Page
* Listing Details Page
* Create Listing Page
* Login/Register Page
* Reviews Section

---

## Author

Aryan Devkar

Full Stack Developer | Backend Engineering Enthusiast

---

### Disclaimer

This project was built for learning purposes to explore full-stack web development concepts and is inspired by platforms such as Airbnb.
