# Todo App

A responsive todo dashboard built with Next.js, React, TypeScript, and Tailwind CSS. The app loads todos and users from JSONPlaceholder, then lets you manage the todo list locally in the browser.

## Features

- View todo statistics for total, completed, pending, and assigned users.
- Search todos by title and filter by status or user.
- Add, edit, delete, and toggle todos from the UI.
- Load larger lists progressively with infinite scroll.
- Switch between light and dark themes with the preference saved locally.
- Use a responsive layout with cards on small screens and a table on desktop.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Environment Variables

By default, the app reads data from `https://jsonplaceholder.typicode.com`. To use a different compatible API, create a `.env.local` file:

```bash
NEXT_PUBLIC_API_URL=https://your-api.example.com
```

The API should expose:

- `GET /todos`
- `GET /users`

## Notes

Todo changes are kept in client-side React state after the initial load. They are not persisted back to the remote API or local storage.
