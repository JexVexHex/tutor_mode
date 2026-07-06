export const metadata = {
  title: "Next.js Tiny Tutorial™",
};

export default function TutorialHome() {
  return (
    <section className="prose dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-4">Welcome to the Tiny Tutorial™</h1>
      <p>
        You’ll learn to craft pages, links, routes, styles and animations in **Next
        15 App Router**. Follow the dots above — they’ll fill up as you advance.
      </p>
      <p className="mt-6">
        Ready? Click the first purple dot or head to <a className="underline" href="/tutorial/lesson-1">Lesson&nbsp;1</a>.
      </p>
    </section>
  );
}
