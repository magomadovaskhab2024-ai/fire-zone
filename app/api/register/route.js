import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const { nickname, password, tiktok = "" } = await request.json();

    const cleanNickname = String(nickname || "").trim();
    const cleanPassword = String(password || "");

    if (!/^[\p{L}\p{N}_-]{3,24}$/u.test(cleanNickname)) {
      return NextResponse.json(
        { message: "Ник: 3–24 символа, только буквы, цифры, _ и -." },
        { status: 400 }
      );
    }

    if (cleanPassword.length < 8 || cleanPassword.length > 72) {
      return NextResponse.json(
        { message: "Пароль должен содержать от 8 до 72 символов." },
        { status: 400 }
      );
    }

    const sql = neon(process.env.DATABASE_URL);

    await sql`
      CREATE TABLE IF NOT EXISTS players (
        id BIGSERIAL PRIMARY KEY,
        nickname TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        tiktok TEXT DEFAULT '',
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `;

    await sql`
      CREATE UNIQUE INDEX IF NOT EXISTS players_nickname_lower_unique
      ON players (LOWER(nickname))
    `;

    const passwordHash = await bcrypt.hash(cleanPassword, 12);

    await sql`
      INSERT INTO players (nickname, password_hash, tiktok)
      VALUES (${cleanNickname}, ${passwordHash}, ${String(tiktok).slice(0, 50)})
    `;

    return NextResponse.json(
      { message: "Регистрация прошла успешно!" },
      { status: 201 }
    );
  } catch (error) {
    if (error?.code === "23505") {
      return NextResponse.json(
        { message: "Этот никнейм уже занят." },
        { status: 409 }
      );
    }

    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "Ошибка сервера. Попробуйте позже." },
      { status: 500 }
    );
  }
}
