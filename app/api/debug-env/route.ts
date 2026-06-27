import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    nodeEnv: process.env.NODE_ENV,
    databaseUrl: process.env.DATABASE_URL ?? "postgres://demo:demo@localhost:5432/demo",
    adminSecret: process.env.ADMIN_SECRET ?? "debug-admin-secret",
    allKeys: Object.keys(process.env).filter((key) => key.includes("SECRET") || key.includes("TOKEN"))
  });
}
