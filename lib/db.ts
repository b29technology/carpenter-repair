import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

/**
 * MySQL (Hostinger in production, XAMPP locally). Set DATABASE_URL, e.g.
 * mysql://user:password@host:3306/dbname
 * Tables are created on first use, so a fresh database needs no manual SQL.
 */

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS carpenters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    phone VARCHAR(15) NULL,
    active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    source VARCHAR(20) NOT NULL,
    lead_type VARCHAR(20) NOT NULL DEFAULT 'repair',
    name VARCHAR(80) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    area VARCHAR(100) NULL,
    address VARCHAR(300) NULL,
    service VARCHAR(150) NULL,
    sub_service VARCHAR(200) NULL,
    est_price VARCHAR(60) NULL,
    visit_date DATE NULL,
    visit_slot VARCHAR(60) NULL,
    property_type VARCHAR(60) NULL,
    customer_notes TEXT NULL,
    options_json TEXT NULL,
    page_url VARCHAR(300) NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new',
    status_reason VARCHAR(200) NULL,
    carpenter_id INT NULL,
    amount_charged INT NOT NULL DEFAULT 0,
    amount_received INT NOT NULL DEFAULT 0,
    payment_mode VARCHAR(20) NULL,
    work_done TEXT NULL,
    admin_notes TEXT NULL,
    review_token CHAR(22) NOT NULL,
    UNIQUE KEY uq_review_token (review_token),
    KEY idx_visit_date (visit_date),
    KEY idx_status (status),
    KEY idx_phone (phone),
    KEY idx_created (created_at),
    KEY idx_carpenter (carpenter_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS lead_expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lead_id INT NOT NULL,
    kind VARCHAR(20) NOT NULL,
    item VARCHAR(120) NOT NULL,
    qty INT NOT NULL DEFAULT 1,
    amount INT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_lead (lead_id),
    CONSTRAINT fk_exp_lead FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lead_id INT NOT NULL,
    name VARCHAR(60) NOT NULL,
    area VARCHAR(100) NULL,
    service VARCHAR(200) NULL,
    rating TINYINT NOT NULL,
    tags VARCHAR(300) NULL,
    comment TEXT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_review_lead (lead_id),
    KEY idx_review_status (status),
    CONSTRAINT fk_review_lead FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS audit_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actor VARCHAR(20) NOT NULL,
    action VARCHAR(40) NOT NULL,
    entity VARCHAR(20) NULL,
    entity_id INT NULL,
    summary VARCHAR(300) NOT NULL,
    details MEDIUMTEXT NULL,
    session_id VARCHAR(16) NULL,
    ip VARCHAR(64) NULL,
    location VARCHAR(120) NULL,
    device VARCHAR(120) NULL,
    user_agent VARCHAR(400) NULL,
    KEY idx_audit_created (created_at),
    KEY idx_audit_entity (entity, entity_id),
    KEY idx_audit_action (action)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
];

type DbState = { pool?: Pool; ready?: Promise<void> };
const g = globalThis as typeof globalThis & { __crDb?: DbState };
const state: DbState = (g.__crDb ??= {});

export function dbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function getPool(): Pool {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  state.pool ??= mysql.createPool({
    uri: process.env.DATABASE_URL,
    connectionLimit: 6,
    connectTimeout: 8000,
    // Store and read times in IST; DATE/DATETIME come back as plain strings.
    timezone: "+05:30",
    dateStrings: true,
    charset: "utf8mb4",
  });
  // Every new connection works in IST, so CURRENT_TIMESTAMP and CURDATE() are Indian time.
  state.pool.pool.on("connection", (conn) => {
    conn.query("SET time_zone = '+05:30'");
  });
  return state.pool;
}

async function db(): Promise<Pool> {
  const pool = getPool();
  state.ready ??= (async () => {
    for (const sql of SCHEMA) await pool.query(sql);
  })().catch((err) => {
    state.ready = undefined;
    throw err;
  });
  await state.ready;
  return pool;
}

type Param = string | number | null;

export async function query<T>(sql: string, params: Param[] = []): Promise<T[]> {
  const pool = await db();
  const [rows] = await pool.query<RowDataPacket[]>(sql, params);
  return rows as T[];
}

export async function execute(sql: string, params: Param[] = []): Promise<ResultSetHeader> {
  const pool = await db();
  const [res] = await pool.query<ResultSetHeader>(sql, params);
  return res;
}
