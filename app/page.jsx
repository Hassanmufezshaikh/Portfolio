import fs from "fs";
import path from "path";
import HomeClient from "./HomeClient";

export default function HomePage() {
  // The résumé button only shows once public/resume.pdf has been added.
  const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  return <HomeClient hasResume={hasResume} />;
}
