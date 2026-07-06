import fs from "fs";
import path from "path";
import Markdown from "react-markdown";

function getLessonContent() {
  return fs.readFileSync(path.join(process.cwd(), "learning-plan/lesson-02.md"), "utf8");
}

export const dynamic = "force-static";

export default function Lesson2() {
  const markdown = getLessonContent();
  return (
    <article className="prose dark:prose-invert max-w-none">
      <Markdown>{markdown}</Markdown>
    </article>
  );
}
