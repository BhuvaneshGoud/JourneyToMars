import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import styles from "./Landing.module.css"

gsap.registerPlugin(ScrollTrigger)

export default function Landing() {
  const landerRef = useRef(null)
  const dustRef = useRef(null)
  const glowRef = useRef(null)
  const lineRefs = useRef([])
  const sectionRef = useRef(null)
  const [touchdown, setTouchdown] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return
    const isTablet = window.innerWidth < 900
    const ctx = gsap.context(() => {
      gsap.to(landerRef.current, {
        top: isTablet ? "calc(70vh - 120px)" : "calc(75vh - 120px)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: isTablet ? "80% top" : "center top",
          scrub: 1.5,
        },
      })

      gsap.to(dustRef.current, {
        opacity: 0.8,
        scale: 2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "center top",
          scrub: 1.2,
        },
      })

      gsap.to(glowRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "40% top",
          end: "80% top",
          scrub: true,
        },
      })

      const starts = ["30%", "55%", "75%", "90%"]
      lineRefs.current.forEach((el, idx) => {
        gsap.from(el, {
          opacity: 0,
          y: 20,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `${starts[idx]} top`,
          },
        })
      })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "90% top",
        once: true,
        onEnter: () => setTouchdown(true),
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const dustParticles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    dx: (Math.random() - 0.5) * 200,
    dy: (Math.random() - 0.2) * 160,
    delay: Math.random() * 0.2,
  }))

  return (
    <section id="landing" className={styles.landing} ref={sectionRef}>
      <div className={styles.sticky}>
        <div className={styles.marsGround}>
          <svg viewBox="0 0 1440 400" preserveAspectRatio="none">
            <rect width="1440" height="400" fill="#0a0a0f" />
            <path d="M0 260 C200 220 400 260 640 230 C900 200 1150 230 1440 200 L1440 400 L0 400 Z" fill="#3d0f00" />
            <path d="M0 300 C220 260 480 300 720 270 C1000 240 1220 270 1440 240 L1440 400 L0 400 Z" fill="#6b1a00" />
            <path d="M0 330 C260 300 520 340 760 310 C1020 280 1240 310 1440 290 L1440 400 L0 400 Z" fill="#8b2500" />
            <ellipse cx="200" cy="340" rx="28" ry="10" fill="#5a1800" />
            <ellipse cx="520" cy="350" rx="32" ry="12" fill="#5a1800" />
            <ellipse cx="980" cy="345" rx="24" ry="9" fill="#5a1800" />
          </svg>
        </div>

        <div ref={landerRef} className={styles.lander}>
          <div ref={glowRef} className={styles.entryGlow} />
          <svg viewBox="0 0 180 200" className={styles.landerSvg} aria-hidden="true">
            <polygon points="90,20 135,60 135,120 90,160 45,120 45,60" fill="#cfd6e0" stroke="#8c94a3" strokeWidth="4" />
            <rect x="35" y="60" width="20" height="60" fill="#274b87" />
            <rect x="125" y="60" width="20" height="60" fill="#274b87" />
            <rect x="82" y="160" width="16" height="18" fill="#4c5566" />
            <line x1="45" y1="120" x2="20" y2="170" stroke="#8c94a3" strokeWidth="6" />
            <line x1="135" y1="120" x2="160" y2="170" stroke="#8c94a3" strokeWidth="6" />
            <line x1="45" y1="80" x2="10" y2="130" stroke="#8c94a3" strokeWidth="5" />
            <line x1="135" y1="80" x2="170" y2="130" stroke="#8c94a3" strokeWidth="5" />
            <line x1="90" y1="20" x2="90" y2="5" stroke="#cfd6e0" strokeWidth="4" />
            <circle cx="90" cy="90" r="10" fill="#4fc3f7" stroke="#d4f1ff" strokeWidth="3" />
            <polygon points="78,178 102,178 90,196" fill="#2f3240" />
          </svg>
          <div ref={dustRef} className={styles.dustCloud} />
        </div>

        <div className={styles.textReveal}>
          {[
            "ENTERING MARS ATMOSPHERE",
            "PARACHUTE DEPLOYED — 1,200m",
            "RETRO ROCKETS FIRING...",
            "⚡ TOUCHDOWN — SOL 1",
          ].map((line, idx) => (
            <div
              key={idx}
              ref={(el) => (lineRefs.current[idx] = el)}
              className={`${styles.line} ${idx === 3 ? styles.touchdown : ""}`}
            >
              {line}
            </div>
          ))}
        </div>

        {touchdown && (
          <div className={styles.dustLayer}>
            {dustParticles.map((p) => (
              <span
                key={p.id}
                className={styles.dustParticle}
                style={{
                  "--dx": `${p.dx}px`,
                  "--dy": `${p.dy}px`,
                  "--delay": `${p.delay}s`,
                }}
              />
            ))}
          </div>
        )}

        <div className={styles.stats}>
          {["Temp: -63°C", "Gravity: 3.72 m/s²", "Atmo: CO₂ 95%"].map((s) => (
            <span key={s} className={styles.statPill}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
