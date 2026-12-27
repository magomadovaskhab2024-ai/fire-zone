"use client";

import { useState } from "react";

export default function Home() {
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [message, setMessage] = useState("");

  async function register(event) {
    event.preventDefault();
    setMessage("Обработка регистрации...");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nickname, password, tiktok }),
      });

      const data = await response.json();
      setMessage(data.message || data.error || "Готово");

      if (response.ok) {
        setNickname("");
        setPassword("");
        setTiktok("");
      }
    } catch {
      setMessage("Не удалось связаться с сервером.");
    }
  }

  return (
    <main>
      <h1>FREE FIRE • СНС 1:1 🎁💸</h1>
      <p style={{ textAlign: "center" }}>
        Сообщество игроков Free Fire
      </p>

      <form onSubmit={register}>
        <input
          placeholder="Игровой никнейм"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          required
          maxLength={24}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />

        <input
          placeholder="TikTok (необязательно)"
          value={tiktok}
          onChange={(e) => setTiktok(e.target.value)}
          maxLength={50}
        />

        <button type="submit">Зарегистрироваться</button>
      </form>

      {message && (
        <p style={{ textAlign: "center" }}>{message}</p>
      )}

      <p style={{ textAlign: "center", fontSize: 12, color: "#aaa" }}>
        Регистрация для сообщества. Не вводи пароль от игрового аккаунта
        или других личных сервисов.
      </p>
    </main>
  );
}
