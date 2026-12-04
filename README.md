# Next.js Project - Lab 1

This is a Next.js project created using `create-next-app`.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## My Projects

1. **PC Track** - A Personal Collection Business Management System for managing customers, debts, payments, and inventory.
2. **Mary Jhen's Coffee** - A Coffee Inventory Management System for monitoring products, stock, and suppliers.
3. **My Mini Site** - A simple website created using Next.js.

Visit `/projects` to see all the projects.

## Lab 1 Questions and Answers

### 1. Why do we await params in Next.js 16?

We use await params because Next.js 16 provides route parameters as a Promise. We need to wait for them before accessing the slug or other information from the URL.

### 2. When does loading.tsx show, and when does error.tsx show?

The loading.tsx file appears while the page is loading. The error.tsx file appears when an unexpected error happens while rendering the page.

### 3. Why must error.tsx start with "use client"?

It must start with "use client" because it needs client-side features, such as handling button clicks and retrying after an error.

## Project Features

- Project list page
- Dynamic project pages using [slug]
- Loading screen with a 2-second demo delay
- Error screen with a Try Again button
- Not-found screen
- Shared projects layout

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

## Deployment

This project can be deployed using [Vercel](https://vercel.com/).