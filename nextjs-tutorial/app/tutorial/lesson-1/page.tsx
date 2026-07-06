import fs from "fs";
import path from "path";
import Markdown from "react-markdown";

function getLessonContent() {
  const filePath = path.join(process.cwd(), "learning-plan/lesson-01.md");
  return fs.readFileSync(filePath, "utf8");
}

export const dynamic = "force-static"; // no data fetching at runtime

export default function Lesson1() {
  const markdown = getLessonContent();
  return (
    <article className="prose dark:prose-invert max-w-none">
      <Markdown>{markdown}</Markdown>
    </article>
  );
}
