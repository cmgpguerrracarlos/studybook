import path from "node:path";
import { createApp } from "./app.js";

const port = Number(process.env.PORT || 4310);
const host = "127.0.0.1";
const app = createApp({ clientDir: path.resolve("dist-client") });

const server = app.listen(port, host, () => {
  console.log(`Salesforce Studybook API listening at http://${host}:${port}`);
});

function shutdown(): void {
  server.close(async () => {
    await app.locals.pdf?.close?.();
    app.locals.db.close();
    process.exit(0);
  });
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

export { app };
