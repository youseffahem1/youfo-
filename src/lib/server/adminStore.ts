import fs from "fs";
import path from "path";
import {
  DEFAULT_SETTINGS,
  SEED_COURSES,
  SEED_LECTURES,
  SEED_PAYMENTS,
  SEED_USERS,
} from "@/lib/seed";
import type {
  AdminLogEntry,
  CourseItem,
  LectureItem,
  PaymentRecord,
  SystemSettings,
  UserAccount,
} from "@/lib/types";

export interface AdminDatabase {
  users: UserAccount[];
  courses: CourseItem[];
  lectures: LectureItem[];
  payments: PaymentRecord[];
  settings: SystemSettings;
  logs: AdminLogEntry[];
  updatedAt: string;
}

const DB_PATH = process.env.ADMIN_DB_PATH || "/tmp/youfo-admin-db.json";

let memoryCache: AdminDatabase | null = null;
let storageMode: "file" | "memory" = "file";

function createInitialDb(): AdminDatabase {
  return {
    users: structuredClone(SEED_USERS),
    courses: structuredClone(SEED_COURSES),
    lectures: structuredClone(SEED_LECTURES),
    payments: structuredClone(SEED_PAYMENTS),
    settings: { ...DEFAULT_SETTINGS },
    logs: [
      {
        id: "log-init",
        action: "SYSTEM_INIT",
        target: "تهيئة قاعدة بيانات لوحة الإدارة",
        actor: "system",
        at: new Date().toISOString(),
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}

export function readAdminDb(): AdminDatabase {
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, "utf8");
      const parsed = JSON.parse(raw) as Partial<AdminDatabase>;
      const db: AdminDatabase = {
        users: Array.isArray(parsed.users) ? parsed.users : structuredClone(SEED_USERS),
        courses: Array.isArray(parsed.courses) ? parsed.courses : structuredClone(SEED_COURSES),
        lectures: Array.isArray(parsed.lectures) ? parsed.lectures : structuredClone(SEED_LECTURES),
        payments: Array.isArray(parsed.payments) ? parsed.payments : structuredClone(SEED_PAYMENTS),
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
        logs: Array.isArray(parsed.logs) ? parsed.logs : [],
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
      memoryCache = db;
      storageMode = "file";
      return db;
    }
  } catch {
    storageMode = "memory";
  }

  if (!memoryCache) {
    memoryCache = createInitialDb();
    writeAdminDb(memoryCache);
  }
  return memoryCache;
}

export function writeAdminDb(db: AdminDatabase): AdminDatabase {
  db.updatedAt = new Date().toISOString();
  memoryCache = db;
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
    storageMode = "file";
  } catch {
    storageMode = "memory";
  }
  return db;
}

export function getStorageInfo() {
  return {
    mode: storageMode,
    path: DB_PATH,
    persistentDisk: Boolean(process.env.ADMIN_DB_PATH),
  };
}

export function appendLog(db: AdminDatabase, action: string, target: string, actor: string): void {
  const entry: AdminLogEntry = {
    id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    action,
    target,
    actor,
    at: new Date().toISOString(),
  };
  db.logs = [entry, ...db.logs].slice(0, 120);
}
