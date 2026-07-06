# Lesson 03 – Styling with Tailwind

## Goal
Refresh the landing page and nav with Tailwind’s utility-first classes.

### 📖 Walkthrough
1. Tailwind v4 is already set up (see `globals.css`).
2. Use classes such as `container mx-auto px-4` to center content, `text-center`, `font-bold` etc.
3. Play with **dark mode**: add `dark:bg-zinc-800 dark:text-zinc-50` to the body or sections.
4. Make the navigation sticky: `sticky top-0 backdrop-blur`.

### 🔨 Exercise
- Add a responsive grid of feature cards: `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6`.
- Each card should scale up slightly on hover (`transform hover:scale-[1.03] transition-transform`).

### 🎯 Quiz
> Tailwind’s `sm:` prefix applies styles when…
>
> A) The viewport *exceeds* the `sm` breakpoint
>
> B) The viewport *is below* the `sm` width

Spoiler for answer.

<details><summary>Solution</summary>
A) It uses **mobile-first** breakpoints, so `sm:` activates when the viewport is ≥ *sm*.
</details>
