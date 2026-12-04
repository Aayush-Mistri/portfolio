"use client";

import { Moon, Sun } from "lucide-react";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={styles.toggle}
      aria-label="Toggle light and dark mode"
      title="Toggle light and dark mode"
    >
      <Moon className={`${styles.icon} ${styles.moon}`} size={16} />
      <Sun className={`${styles.icon} ${styles.sun}`} size={16} />
    </button>
  );
}
