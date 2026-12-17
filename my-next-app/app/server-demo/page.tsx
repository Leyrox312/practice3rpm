import { io } from "next/cache";
import { Suspense } from "react";

async function ServerTime() {
  await io();
  const time = new Date().toISOString();
  console.log("Это сообщение появится в терминале, а не в браузере");
  return <p>Время на сервере: {time}</p>;
}

// Server Component (по умолчанию) — нет директивы в начале файла
export default async function ServerDemo() {
  return (
    <div>
      <h1>Server Component</h1>
      <Suspense fallback={<p>Загрузка времени с сервера...</p>}>
        <ServerTime />
      </Suspense>
    </div>
  );
}
