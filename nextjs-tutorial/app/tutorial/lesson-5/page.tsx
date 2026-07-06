import fs from "fs";
import path from "path";
import Markdown from "react-markdown";

export const dynamic = "force-static";

export default function Lesson5() {
  const markdown = fs.readFileSync(path.join(process.cwd(), "learning-plan/lesson-05.md"), "utf8");
  return (
    <article className="prose dark:prose-invert max-w-none">
      <Markdown>{markdown}</Markdown>
    </article>
  );
}
