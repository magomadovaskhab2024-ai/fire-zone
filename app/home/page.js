
"use client";

import { useEffect, useState } from "react";

export default function PlayerHome() {
  const [nickname, setNickname] = useState("");

  useEffect(() => {
    const saved = sessionStorage.getItem("playerNickname");
    if (!saved) {
      window.location.href = "/";
      return;
    }
    setNickname(saved);
  }, []);

  return (
    <main className="container">
      <h1>🔥 FREE FIRE • СНС 1:1 🎁💸</h1>
      <p>СООБЩЕСТВО ИГРОКОВ FREE FIRE</p>

      <h2>Добро пожаловать, {nickname}!</h2>

      <section>
        <h2>🏆 Турниры сообщества</h2>
        <p>Следи за новостями и расписанием дружеских матчей.</p>
      </section>

      <section>
        <h2>👥 Участники</h2>
        <p>Здесь будет список игроков сообщества.</p>
      </section>

      <section>
        <h2>🎮 Матчи</h2>
        <p>Здесь появятся матчи и результаты.</p>
      </section>

      <section>
        <h2>📢 Новости</h2>
        <p>Следи за обновлениями сообщества.</p>
      </section>

      <a href="/">Вернуться на регистрацию</a>
    </main>
  );
}
