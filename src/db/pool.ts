import sql from "mssql";
import { z } from "zod";

const EnvSchema = z.object({
  MSSQL_SERVER: z.string(),
  MSSQL_USER: z.string(),
  MSSQL_PASSWORD: z.string(),
  MSSQL_DATABASE: z.string(),
  MSSQL_PORT: z.string(),
});

EnvSchema.parse(process.env);

const config: sql.config = {
  server: process.env.MSSQL_SERVER!,
  user: process.env.MSSQL_USER!,
  password: process.env.MSSQL_PASSWORD!,
  database: process.env.MSSQL_DATABASE!,
  port: Number(process.env.MSSQL_PORT!),
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

let pool: sql.ConnectionPool | null = null;

export async function getPool() {
  if (pool) return pool;
  else {
  console.log("spl error")
}
  pool = await new sql.ConnectionPool(config).connect();
  console.log("🟢 Connected to SQL Server");
  return pool;
}
