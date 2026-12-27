"use client";

import { useEffect, useState } from "react";

export default function PlayerHome() {
  const [nickname, setNickname] = useState("");

  useEffect(() => {
    const savedNickname = sessionStorage.getItem("playerNickname");

    if (!savedNickname) {
      window.location.href = "/";
      return;
    }

    setNickname(savedNickname);
  }, []);

  return (
    <main className="container">
      <h1>FREE FIRE • СНС 1:1 🎁💸</h1>
      <p>Сообщество игроков Free Fire</p>
      <h2>Добро пожаловать, {nickname}!</h2>
      <p>Ты успешно зарегистрировался в сообществе.</p>
      <a href="/">На главную</a>
    </main>
  );
}
