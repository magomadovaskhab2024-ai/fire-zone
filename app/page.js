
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

      if (!response.ok) {
        setMessage(data.error || "Ошибка регистрации");
        return;
      }

      sessionStorage.setItem("playerNickname", nickname);
      window.location.href = "/home";
    } catch {
      setMessage("Ошибка сервера. Попробуйте позже.");
    }
  }

  return (
    <main className="container">
      <h1>FREE FIRE • СНС 1:1 🎁💸</h1>
      <p>Сообщество игроков Free Fire</p>

      <form onSubmit={register}>
        <input
          placeholder="Игровой никнейм"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          placeholder="TikTok (необязательно)"
          value={tiktok}
          onChange={(e) => setTiktok(e.target.value)}
        />

        <button type="submit">Зарегистрироваться</button>
      </form>

      <p>{message}</p>
      <small>
        Регистрация для сообщества. Не вводи пароль от игрового аккаунта
        или других личных сервисов.
      </small>
    </main>
  );
}


