import { useEffect, useState } from "react"
import styles from "./ProgressBar.module.css"

export default function ProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight || 1
      const pct = (window.scrollY / maxScroll) * 100
      setProgress(Math.min(Math.max(pct, 0), 100))
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className={styles.container}>
      <div
        className={styles.fill}
        style={{ width: `${progress}%` }}
        aria-hidden
      />
    </div>
  )
}
