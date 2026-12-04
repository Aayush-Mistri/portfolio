import styles from "./ShinyText.module.css";

interface ShinyTextProps {
  text: string;
  className?: string;
  speed?: number;
}

export default function ShinyText({ text, className = "", speed = 5 }: ShinyTextProps) {
  return (
    <span
      className={`${styles.shiny} ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {text}
    </span>
  );
}
