import os from "node:os";
import path from "node:path";

export function getStudybookDataDir(env: NodeJS.ProcessEnv = process.env): string {
  if (env.STUDYBOOK_DATA_DIR?.trim()) return path.resolve(env.STUDYBOOK_DATA_DIR);

  if (process.platform === "win32") {
    return path.join(env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"), "SalesforceStudybook");
  }
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support", "SalesforceStudybook");
  }
  return path.join(env.XDG_DATA_HOME || path.join(os.homedir(), ".local", "share"), "salesforce-studybook");
}
