// Removes the placeholder page that `output: "export"` forces us to emit when no notes are published.
import fs from "node:fs";
import path from "node:path";

const placeholder = path.join(process.cwd(), "out", "notes", "__no-notes__");
if (fs.existsSync(placeholder)) {
  fs.rmSync(placeholder, { recursive: true, force: true });
  console.log("postbuild: removed notes placeholder page");
}
