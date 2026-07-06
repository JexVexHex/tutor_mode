# Lesson 02 – Semantic Landing Page

## Goal
Craft a landing page that uses proper HTML5 elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) and responsive Tailwind classes.

### 📖 Walkthrough
1. Inside `app/landing/` create `page.tsx`. This will live at `/landing`.
2. Structure:
   ```tsx
   <header>/* logo + nav */</header>
   <main>
     <section>Hero</section>
     <section>Features (use 3 `<article>` cards)</section>
   </main>
   <footer>©️ Your Name</footer>
   ```
3. Use Tailwind utilities for spacing (`py-16`, `mx-auto`), grid or flexbox layout (`grid-cols-3 gap-6`).
4. Add a call-to-action button with `Link` to `/contact`.

### 🔨 Exercise
- Give the hero section a gradient BG (`bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500`) and add a subtle `hover:scale-105` animation.

### 🎯 Quiz
> Which HTML element groups *standalone* pieces of content like a card?
>
> A) `<section>`
>
> B) `<article>`
>
> C) `<aside>`

Answer in spoiler below.

<details><summary>Solution</summary>
B) `<article>`.
</details>
