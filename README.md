# User Operations Workspace
 User Operations built with Next.js App Router, TypeScript, Tailwind CSS, and Jest.

This project demonstrates modern frontend engineering practices including:

* Server Components
* ISR (Incremental Static Regeneration)
* Client-side filtering/sorting/pagination
* Responsive UI
* Error boundaries
* Loading skeletons
* SEO metadata
* Unit testing with Jest + RTL

---

# Tech Stack

* Next.js 15+ (App Router)
* TypeScript
* Tailwind CSS
* React
* Jest
* React Testing Library

---

# Features

## Users List (`/users`)

* Fetch users from JSONPlaceholder
* Responsive desktop/mobile layout
* Search users by name/email
* Sort users
* Filter users with pending todos
* Client-side pagination
* Derived activity signals:

  * total posts
  * completed todos
  * pending todos
* Loading state
* Error state
* Empty state

---

## User Details (`/users/[id]`)

* User profile information
* Company information
* Address information
* User posts section
* User todos section
* SEO metadata via `generateMetadata`
* Invalid user handling
* Error boundary
* Loading skeleton

---

# Rendering Strategy

This application uses a hybrid rendering architecture:

| Feature                       | Strategy               |
| ----------------------------- | ---------------------- |
| Initial page render           | Server Components      |
| Caching                       | ISR (`revalidate: 60`) |
| Search/filter/sort/pagination | Client-side            |
| Error handling                | Route Error Boundaries |

---

# Getting Started

## 1. Clone Repository

```bash
git clone <your-repository-url>

cd user-operations-workspace
```

---

## 2. Install Dependencies

```bash
npm install
```
set .env BASE_URL=https://jsonplaceholder.typicode.com
---

## 3. Run Development Server

```bash
npm run dev
```

Application will run on:

```txt
http://localhost:3000
```

---

# Build for Production

```bash
npm run build
```

Start production server:

```bash
npm start
```

---

# Testing

## Run Tests

```bash
npm test
```

---

## Watch Mode

```bash
npm test -- --watch
```

---

## Coverage

```bash
npm test -- --coverage
```

---

# ISR (Incremental Static Regeneration)

The application uses ISR with:

```ts
revalidate: 60
```

This means:

* pages are cached
* regenerated every 60 seconds
* faster performance
* reduced API calls

Example:

```ts
fetch(url, {
  next: {
    revalidate: 60
  }
})
```

---

# API Source

This project uses:

[JSONPlaceholder](https://jsonplaceholder.typicode.com?utm_source=chatgpt.com)

Endpoints:

* `/users`
* `/posts`
* `/todos`

---

# Error Handling

Implemented:

* route-level error boundaries
* loading states
* invalid route handling
* graceful fetch failures
* empty state UI

---

# Accessibility

Features included:

* semantic table structure
* accessible buttons/links
* keyboard-friendly navigation
* responsive layouts
* readable mobile UI

---

# Performance Optimizations

* Server Components
* ISR caching
* Memoized filtering/sorting
* Client-side pagination
* Reduced unnecessary renders

---

# Future Improvements

Potential production upgrades:

* React Query or SWR
* URL-based filters/search params
* Virtualized tables
* Dark mode
* Authentication
* Role-based access
* Playwright E2E testing
* Sentry error monitoring
* API route layer
* Database integration

---

# Deployment

Recommended deployment platform:

[Vercel](https://vercel.com?utm_source=chatgpt.com)

Deploy:

```bash
vercel
```

or connect GitHub repository directly in Vercel dashboard.

---

# Author

Built with:

* Next.js App Router
* TypeScript
* Tailwind CSS
* Jest + React Testing Library
