# Lesson 04 – Micro-Animations with Framer Motion

## Goal
Animate page transitions and UI bits for delight ✨

### 📖 Walkthrough
1. Install: `npm install framer-motion` (already added to package.json).
2. Wrap contents of a component with `<motion.div>`
   ```tsx
   import { motion } from "framer-motion";
   
   <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
     ...
   </motion.div>
   ```
3. For *route transitions*, create `app/tutorial/layout.tsx` that renders children in a `motion.div` with `usePathname()` key so it re-animates on path change.

### 🔨 Exercise
- Animate the CTA button on hover (`whileHover={{ scale: 1.05 }}`) and tap (`whileTap={{ scale: 0.95 }}`).

### 🎯 Quiz
> Which prop triggers Framer Motion’s hover animation?
>
> A) `animateHover`
>
> B) `whileHover`
>
> C) `onHover`

Reveal answer:
<details><summary>Solution</summary>
B) `whileHover`.
</details>
