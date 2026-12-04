# Next.js Project - Lab 1

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page automatically updates as you edit the file.

## My Projects

This project contains three sample projects:

1. **PC Track** - A Personal Collection Business Management System that helps manage customer records, debts, payments, products, and inventory.
2. **Mary Jhen's Coffee** - A Coffee Inventory Management System designed to monitor coffee products, stock levels, suppliers, and inventory records.
3. **My Mini Site** - A simple website created using Next.js with Home, About, and Contact pages.

Visit `/projects` to see the complete list of projects. Click a project name to view its details.

## Lab 1 - Questions and Answers

### 1. Why do we `await params` in Next.js 16?

We use `await params` because Next.js 16 provides route parameters as a Promise. We need to wait for the parameters before getting the slug or other information from the URL.

### 2. When does `loading.tsx` show, and when does `error.tsx` show?

The `loading.tsx` file shows a loading message while the page is being loaded. The `error.tsx` file appears when an unexpected error happens while loading or rendering the page.

### 3. Why must `error.tsx` start with `"use client"`?

It must start with `"use client"` because error pages need client-side features. This allows us to use interactive elements like the Try Again button to handle errors.

## Project Features

- Displays a list of projects.
- Allows users to open individual project pages.
- Uses dynamic routing with `[slug]`.
- Uses `await params` to get the project slug.
- Includes a loading screen with a 2-second demo delay.
- Includes an error screen with a Try Again button.
- Displays a not-found screen for projects that do not exist.
- Includes a shared projects layout.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - An interactive Next.js tutorial.

You can check out the [Next.js GitHub repository](https://github.com/vercel/next.js).

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.