import fs from "fs";
import path from "path";
import Markdown from "react-markdown";

const markdown = fs.readFileSync(path.join(process.cwd(), "learning-plan/lesson-03.md"), "utf8");

export const dynamic = "force-static";

export default function Lesson3() {
  return (
    <article className="prose dark:prose-invert max-w-none">
      <Markdown>{markdown}</Markdown>
    </article>
  );
}
