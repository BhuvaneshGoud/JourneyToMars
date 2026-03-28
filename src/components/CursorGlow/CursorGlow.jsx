import { useEffect, useRef, useState } from "react"
import styles from "./CursorGlow.module.css"

const tintMap = {
  early: "rgba(79, 195, 247, 0.25)",
  mid: "rgba(240, 230, 211, 0.18)",
  late: "rgba(232, 101, 26, 0.25)",
}

export default function CursorGlow() {
  const glowRef = useRef(null)
  const tintRef = useRef(tintMap.early)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (window.innerWidth <= 768) return
    setEnabled(true)

    const handleMove = (e) => {
      if (!glowRef.current) return
      glowRef.current.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`
    }

    const sections = ["hero", "countdown", "travel", "landing", "exploration"]
    const handleScroll = () => {
      const center = window.scrollY + window.innerHeight / 2
      let active = "early"
      const positions = sections
        .map((id) => {
          const el = document.getElementById(id)
          return el ? { id, top: el.offsetTop } : null
        })
        .filter(Boolean)
      for (let i = positions.length - 1; i >= 0; i--) {
        if (center >= positions[i].top) {
          const id = positions[i].id
          if (id === "hero" || id === "countdown") active = "early"
          else if (id === "travel") active = "mid"
          else active = "late"
          break
        }
      }
      const tint = tintMap[active]
      if (tintRef.current !== tint && glowRef.current) {
        tintRef.current = tint
        glowRef.current.style.background = `radial-gradient(circle, ${tint} 0%, transparent 70%)`
      }
    }

    let ticking = false
    const onMove = (e) => {
      if (!glowRef.current || ticking) return
      ticking = true
      requestAnimationFrame(() => {
        glowRef.current.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`
        ticking = false
      })
    }

    window.addEventListener("mousemove", onMove)
    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  if (!enabled) return null

  return <div ref={glowRef} className={styles.glow} />
}
