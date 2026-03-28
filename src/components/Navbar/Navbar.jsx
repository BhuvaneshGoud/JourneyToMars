import { useEffect, useMemo, useState } from "react"
import styles from "./Navbar.module.css"

export default function Navbar() {
  const [activeIndex, setActiveIndex] = useState(0)

  const sections = useMemo(
    () => [
      { id: "hero", label: "Launch" },
      { id: "countdown", label: "Countdown" },
      { id: "travel", label: "Travel" },
      { id: "landing", label: "Landing" },
      { id: "exploration", label: "Exploration" },
    ],
    []
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sections.findIndex((s) => s.id === entry.target.id)
            if (index !== -1) setActiveIndex(index)
          }
        })
      },
      { threshold: 0.5 }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const mid = window.scrollY + window.innerHeight / 2
        let current = 0
        sections.forEach((s, idx) => {
          const el = document.getElementById(s.id)
          if (el && el.offsetTop <= mid) current = idx
        })
        setActiveIndex(current)
        ticking = false
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [sections])

  const handleClick = (id, idx) => {
    setActiveIndex(idx)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <div className={styles.navbar}>
        {sections.map(({ id, label }, idx) => (
          <button
            key={id}
            className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ""}`}
            aria-label={label}
            onClick={() => handleClick(id, idx)}
          >
            <span className={styles.tooltip}>{label}</span>
          </button>
        ))}
      </div>

      <div className={styles.navbarMobile}>
        {sections.map(({ id, label }, idx) => (
          <button
            key={id}
            className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ""}`}
            aria-label={label}
            onClick={() => handleClick(id, idx)}
          >
            <span className={styles.tooltip}>{label}</span>
          </button>
        ))}
      </div>
    </>
  )
}
