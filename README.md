Saint Francis of Assisi University Website

The Saint Francis of Assisi University is a fictional institution. It is presented as a university offering training programs in various fields:

Social Sciences (Law, Anthropology, Management)

Human Sciences (Psychology)

Ecclesiastical Sciences (Philosophy and Theology)

This project is a web platform that primarily serves as the official showcase website of the university.

🎯 Project Goals

Provide an online presence for the university

Present each academic program and degree path

Display information about the training process and tuition/pricing

Allow online applications to entrance exams

Track admission results and process

For students:

After admission, access a dashboard with:

Timetable

Grades

News & updates

For the administration (Assistants, Professors, Staff):

Publish announcements and news

Share events and important information

🛠️ Tech Stack
Frontend

Next.js – React framework for SSR/SSG

Zustand – Global state management

React Hook Form – Form handling

Tailwind CSS – Utility-first styling for fast UI development

Shadcn UI – Prebuilt accessible components with TailwindCSS

Lucide React – Icon library

Backend

Prisma – ORM for database queries

Zod – Schema validation (works with React Hook Form)

Database

PostgreSQL

Authentication

Better-auth – Simple authentication management for Next.js

🚀 Getting Started

1. Clone the repository
   git clone https://github.com/TsantaM/university-sfa-website.git
   cd saint-francis-university

2. Install dependencies
   pnpm install

3. Setup environment variables

Create a .env file at the root of the project with the following variables (adjust to your config):

DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
NEXTAUTH_SECRET="your_secret_key"

4. Setup the database

Run Prisma migrations to sync your PostgreSQL database:

pnpm prisma migrate dev

(Optional) Generate Prisma client:

pnpm prisma generate

Setup environment variables

Create a .env file at the root of the project with the following variables (adjust to your config):

DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
NEXTAUTH_SECRET="your_secret_key"

# Better Auth

BETTER_AUTH_SECRET="your_better_auth_secret"
BETTER_AUTH_URL="http://localhost:3000"

5. Better Auth Initialization

Better Auth requires you to generate a secret key before using it.

Install the CLI globally (if not already):

pnpm dlx better-auth-cli


Generate a secret:

pnpm dlx better-auth-cli generate


This will output a secure random string. Copy it and paste it into your .env file under:

BETTER_AUTH_SECRET="paste_generated_key_here" (Get in the doc : https://www.better-auth.com/docs/installation)


In your project, initialize Better Auth inside your Next.js API route (usually src/lib/auth.ts or similar):

import { betterAuth } from "better-auth";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET!,
  baseURL: process.env.BETTER_AUTH_URL!,
});


You can now use the auth instance across your project to handle sign-in, sign-out, and session management.

6. Start the development server
   pnpm dev

Now open http://localhost:3000 in your browser 🎉
