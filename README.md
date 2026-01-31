# My E-Commerce App

## Project Overview

This project is a full-stack **E-Commerce Product Catalog** built using **Next.js (Pages Router)** with **Server-Side Rendering (SSR)**, **Prisma**, **PostgreSQL**, **NextAuth.js**, and **Docker**. The application demonstrates modern full-stack development practices including authentication, database management, API routes, protected pages, and automated containerized setup.

The project was developed as part of an **Intermediate-level Full Stack / Backend Development task**.

---

## Tech Stack

* Frontend: Next.js (Pages Router), React, Tailwind CSS
* Backend: Next.js API Routes
* Database: PostgreSQL
* ORM: Prisma
* Authentication: NextAuth.js (GitHub OAuth)
* Validation: Zod
* Containerization: Docker & Docker Compose

---

## Features Implemented

* Server-Side Rendered product listing page
* Dynamic product detail pages
* Server-side search and pagination
* User authentication using GitHub OAuth
* Protected cart page (authentication required)
* Shopping cart API (add, view, remove items)
* Database schema with relations (User, Product, Cart, CartItem)
* Automated database seeding
* Fully containerized setup using Docker
* Data-testid attributes for automated testing

---

## Project Structure

```
my-ecommerce-app/
├── pages/
│   ├── api/
│   │   ├── auth/[...nextauth].js
│   │   └── cart/index.js
│   ├── products/[id].js
│   ├── cart.js
│   └── index.js
├── prisma/
│   ├── schema.prisma
│   └── seed.js
├── public/
│   └── images
├── middleware.js
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── submission.json
├── .gitignore
└── README.md
```

---

## Environment Variables

Create a `.env` file locally using the values shown in `.env.example`.

Required variables:

```
DATABASE_URL=
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

Note:

* `.env` must NOT be committed to GitHub
* `.env.example` is committed for reference only

---

## Docker Setup & Running the Project

Ensure Docker and Docker Compose are installed.

Run the entire project with a single command:

```
docker-compose up --build
```

This will:

* Start PostgreSQL
* Apply Prisma migrations
* Seed the database
* Start the Next.js application

Application will be available at:

```
http://localhost:3000
```

---

## Authentication

* GitHub OAuth is configured via NextAuth.js
* Unauthenticated users are redirected to GitHub login
* Cart and protected routes require authentication

Test user (seeded automatically):

```
Email: test.user@example.com
Name: Test User
```

---

## Cart Functionality

API Endpoints:

* `GET /api/cart` – Fetch user cart
* `POST /api/cart` – Add product to cart
* `DELETE /api/cart` – Remove product from cart

All cart routes:

* Require authentication
* Validate request body using Zod

---

## Security Notes

* No secrets are committed to the repository
* `.env` is ignored via `.gitignore`
* OAuth secrets are stored locally only
* Prisma and NextAuth handle session security

---

## Submission Files

The following required submission files are included:

* `docker-compose.yml`
* `Dockerfile`
* `.env.example`
* `submission.json`
* `prisma/schema.prisma`
* `middleware.js`
* All required pages and API routes

---

## Status

All core requirements from the project documentation have been implemented and verified.

The project is ready for submission.

---

