import { useEffect, useRef } from "react"
import styles from "./StarField.module.css"

export default function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    let animationFrameId
    const stars = []
    const bgColor = { r: 10, g: 10, b: 15 }
    const isMobile = window.innerWidth < 768

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const lerp = (a, b, t) => a + (b - a) * t
    const lerpColor = (start, end, t) => ({
      r: Math.round(lerp(start.r, end.r, t)),
      g: Math.round(lerp(start.g, end.g, t)),
      b: Math.round(lerp(start.b, end.b, t)),
    })

    const setBackground = (t) => {
      const start = { r: 10, g: 10, b: 15 }
      const end = { r: 20, g: 8, b: 5 }
      const mixed = lerpColor(start, end, t)
      bgColor.r = mixed.r
      bgColor.g = mixed.g
      bgColor.b = mixed.b
      canvas.style.backgroundColor = `rgba(${mixed.r}, ${mixed.g}, ${mixed.b}, 1)`
    }

    resize()
    window.addEventListener("resize", resize)

    const createStar = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      baseOpacity: Math.random() * 0.7 + 0.3,
      speed: Math.random() * 0.4 + 0.1,
      twinkleSpeed: Math.random() * 2 + 0.5,
      phase: Math.random() * Math.PI * 2,
    })

    const starCount = isMobile ? 50 : 140
    for (let i = 0; i < starCount; i++) {
      stars.push(createStar())
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = `rgba(${bgColor.r}, ${bgColor.g}, ${bgColor.b}, 1)`
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const now = Date.now() / 1000
      for (const star of stars) {
        const twinkle = Math.sin(now * star.twinkleSpeed + star.phase) * 0.5 + 0.5
        const opacity = star.baseOpacity * (0.6 + 0.4 * twinkle)
        ctx.beginPath()
        ctx.fillStyle = `rgba(240, 230, 211, ${opacity})`
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fill()

        star.y += star.speed
        if (star.y > canvas.height) {
          star.y = 0
          star.x = Math.random() * canvas.width
        }
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    const onScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight || 1
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
      setBackground(progress)
    }

    setBackground(0)
    if (!isMobile) {
      window.addEventListener("scroll", onScroll)
    }
    draw()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", resize)
      if (!isMobile) window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}
