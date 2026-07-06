"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

const steps = [
  { href: "/tutorial", label: "Intro" },
  { href: "/tutorial/lesson-1", label: "Pages" },
  { href: "/tutorial/lesson-2", label: "Landing" },
  { href: "/tutorial/lesson-3", label: "Styling" },
  { href: "/tutorial/lesson-4", label: "Motion" },
  { href: "/tutorial/lesson-5", label: "Quiz" },
];

export default function TutorialLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const currentIndex = steps.findIndex((s) => pathname.startsWith(s.href));
  const progress = (currentIndex / (steps.length - 1)) * 100;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Progress Bar */}
      <div className="h-2 w-full bg-gray-200 dark:bg-gray-700">
        <motion.div
          className="h-full bg-purple-500 origin-left"
          style={{ width: `${progress}%` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Step links */}
      <nav className="flex gap-2 justify-center py-4">
        {steps.map((step, idx) => (
          <Link key={step.href} href={step.href}>
            <span
              className={`w-2.5 h-2.5 rounded-full inline-block transition-colors ${
                idx <= currentIndex ? "bg-purple-500" : "bg-gray-300 dark:bg-gray-600"
              }`}
            />
          </Link>
        ))}
      </nav>

      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-grow container mx-auto p-6"
      >
        {children}
      </motion.main>
    </div>
  );
}
