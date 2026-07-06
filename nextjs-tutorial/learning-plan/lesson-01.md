# Lesson 01 – Pages & Routes

## Goal
Create two new pages (`/about` + `/contact`) using the **App Router** and navigate using `<Link>` without a full refresh.

### 📖 Walkthrough
1. In `app/` create folders `about/` and `contact/`. Each folder gets a `page.tsx`.
2. A file named `page.tsx` becomes the **route entry point**. The folder name becomes the **URL segment**.
3. Import `Link` from `next/link`. Place a `<Link href="/about">About</Link>` anywhere to navigate.
4. Next automatically turns that into a **client-side navigation** (prefetch + no refresh).
5. Repeat for `/contact`.

### 🔨 Exercise
- Add a `<nav>` inside `app/layout.tsx` that shows links to Home, About & Contact.
- Use Tailwind classes to lay them out horizontally with some hover effects (`hover:underline`).

### 🎯 Quiz
> How does the App Router determine your route structure?
>
> A) From explicit route objects in `next.config.js`
>
> B) From folder / file structure inside `app/`
>
> C) From `react-router` declarations

Correct answer at bottom of file – *no peeking!* 😉

<details>
<summary>Solution</summary>
B) Folder / file structure inside `app/`.
</details>
