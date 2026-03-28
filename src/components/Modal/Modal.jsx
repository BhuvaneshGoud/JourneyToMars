import { useEffect } from "react"
import styles from "./Modal.module.css"

export default function Modal({ site, onClose }) {
  useEffect(() => {
    if (!site) return
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.()
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [site, onClose])

  if (!site) return null

  const stop = (e) => e.stopPropagation()

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={stop}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className={styles.header}>
          <span className={styles.emoji}>{site.emoji}</span>
          <div>
            <h3>{site.name}</h3>
            <p>{site.tagline}</p>
          </div>
        </div>
        <p className={styles.detail}>{site.detail}</p>
        <div className={styles.statsGrid}>
          {Object.entries(site.stats).map(([k, v]) => (
            <div key={k} className={styles.statItem}>
              <span className={styles.statLabel}>{k}</span>
              <span className={styles.statValue}>{v}</span>
            </div>
          ))}
        </div>
        <div className={styles.illustration} style={{ background: site.color }}>
          <svg viewBox="0 0 200 120">
            <rect x="20" y="60" width="160" height="40" fill="rgba(0,0,0,0.18)" />
            <circle cx="60" cy="50" r="26" fill="rgba(255,255,255,0.4)" />
            <circle cx="130" cy="40" r="20" fill="rgba(255,255,255,0.3)" />
            <polygon points="30,90 80,70 140,95 170,80 170,100 30,100" fill="rgba(0,0,0,0.25)" />
          </svg>
        </div>
      </div>
    </div>
  )
}
