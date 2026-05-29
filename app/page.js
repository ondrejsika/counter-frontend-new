"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [count, setCount] = useState(null);
  const [extraText, setExtraText] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCounter = async () => {
      try {
        const res = await fetch("/api/counter");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setCount(data.count ?? data.value ?? data.counter ?? data);
        setExtraText(data.extra_text ?? null);
        setError(null);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchCounter();
    const interval = setInterval(fetchCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.label}>{extraText}</h1>
        {error ? (
          <p className={styles.error}>Error: {error}</p>
        ) : (
          <p className={styles.count}>
            {count === null ? "Loading…" : count}
          </p>
        )}
      </main>
    </div>
  );
}
