import path from "node:path";
import { openDatabase } from "../src/server/database.js";
import { syncContent } from "../src/server/content.js";

const db = openDatabase();
try {
  const result = syncContent(db, path.resolve(process.argv[2] || "content"));
  db.pragma("optimize");
  console.log(`Content synchronized: ${JSON.stringify(result)}`);
} finally {
  db.close();
}
