import fs from "node:fs/promises";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "users.json");

async function ensureDb() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(dbPath);
  } catch {
    await fs.writeFile(dbPath, JSON.stringify({ users: [] }, null, 2), "utf8");
  }
}

async function readDb() {
  await ensureDb();
  const raw = await fs.readFile(dbPath, "utf8");
  return JSON.parse(raw);
}

async function writeDb(data) {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2), "utf8");
}

export async function findUserByEmail(email) {
  const data = await readDb();
  return data.users.find((user) => user.email === email) || null;
}

export async function createUser({ email, name, passwordHash }) {
  const data = await readDb();
  const id = Date.now();
  const user = { id, email, name, password_hash: passwordHash, created_at: new Date().toISOString() };
  data.users.push(user);
  await writeDb(data);
  return user;
}
