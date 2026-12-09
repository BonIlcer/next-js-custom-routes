'use client';

export default function LoadError() {
  return (
    <>
      <h1>Не удалось загрузить страницу</h1>
      <button onClick={() => window.location.reload()}>Повторить</button>
    </>
  );
}
