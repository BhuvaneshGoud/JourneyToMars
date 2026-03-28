import { useEffect, useMemo, useState } from "react"
import styles from "./Loader.module.css"

const statusText = "INITIALIZING MISSION SYSTEMS..."

export default function Loader({ isVisible = true }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!isVisible) {
      const timeout = setTimeout(() => setHidden(true), 800)
      return () => clearTimeout(timeout)
    }
    setHidden(false)
  }, [isVisible])

  const letters = useMemo(
    () => statusText.split("").map((char, idx) => ({ char, idx })),
    []
  )

  return (
    <div
      className={`${styles.loader} ${
        !isVisible ? styles.loaderHidden : ""
      } ${hidden ? styles.loaderGone : ""}`}
    >
      <div className={styles.logoWrap}>
        <svg
          className={styles.ring}
          width="140"
          height="140"
          viewBox="0 0 140 140"
        >
          <circle
            className={styles.outer}
            cx="70"
            cy="70"
            r="45"
            fill="none"
            strokeWidth="6"
          />
          <circle
            className={styles.inner}
            cx="70"
            cy="70"
            r="28"
            fill="none"
            strokeWidth="4"
          />
        </svg>
        <span className={styles.mark}>M</span>
      </div>

      <div className={styles.status}>
        {letters.map(({ char, idx }) => (
          <span
            key={idx}
            style={{ animationDelay: `${idx * 0.05}s` }}
            className={styles.letter}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>

      <div className={styles.loadingBar}>
        <div className={styles.fill} />
      </div>
    </div>
  )
}
