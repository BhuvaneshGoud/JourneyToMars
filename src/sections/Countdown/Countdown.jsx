import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import useCountdown from "../../hooks/useCountdown"
import styles from "./Countdown.module.css"

gsap.registerPlugin(ScrollTrigger)

const STATS_DATA = [
  { icon: "🛸", label: "Distance", value: "228M", unit: "kilometers" },
  { icon: "⏱️", label: "Travel Time", value: "7", unit: "months" },
  { icon: "👨‍🚀", label: "Crew Size", value: "6", unit: "astronauts" },
  { icon: "🚀", label: "Rocket", value: "ARES-7", unit: "mission class" },
]

export default function Countdown() {
  const { hours, minutes, seconds, isDone } = useCountdown(3 * 3600 + 15 * 60 + 20)
  const [flash, setFlash] = useState(false)
  const [shake, setShake] = useState(false)
  const [particles, setParticles] = useState([])

  const clockRef = useRef(null)
  const statRefs = useRef([])
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from(clockRef.current, {
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        opacity: 0,
        y: -40,
        duration: 0.8,
        ease: "power3.out",
      })

      gsap.from(statRefs.current, {
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    setFlash(true)
    const t = setTimeout(() => setFlash(false), 200)
    return () => clearTimeout(t)
  }, [seconds, minutes, hours])

  const handleLaunch = () => {
    setShake(true)
    setTimeout(() => setShake(false), 600)
    const now = Date.now()
    const newParticles = Array.from({ length: 20 }).map((_, i) => ({
      id: now + i,
      tx: Math.cos(Math.random() * Math.PI * 2) * (Math.random() * 120 + 40),
      ty: Math.sin(Math.random() * Math.PI * 2) * (Math.random() * 120 + 40),
      duration: Math.random() * 0.6 + 0.4,
    }))
    setParticles(newParticles)
    setTimeout(() => setParticles([]), 800)
  }

  const renderParticles = () =>
    particles.map((p) => (
      <span
        key={p.id}
        className={styles.particle}
        style={{
          "--tx": `${p.tx}px`,
          "--ty": `${p.ty}px`,
          "--duration": `${p.duration}s`,
        }}
      />
    ))

  return (
    <section
      id="countdown"
      className={`${styles.countdown} ${shake ? styles.shake : ""}`}
      ref={sectionRef}
    >
      <div className={styles.overlayGrid} />
      <div className={styles.header}>
        <span className={styles.tminus}>T-MINUS</span>
        <p className={styles.sub}>LAUNCH SEQUENCE INITIATED</p>
      </div>

      <div ref={clockRef} className={styles.clockDisplay}>
        {isDone ? (
          <div className={styles.liftoff}>LIFTOFF!</div>
        ) : (
          <>
            <ClockBlock label="HOURS" value={hours} flash={flash} />
            <ClockBlock label="MINUTES" value={minutes} flash={flash} />
            <ClockBlock label="SECONDS" value={seconds} flash={flash} />
          </>
        )}
      </div>

      <div className={styles.statsGrid}>
        {STATS_DATA.map((item, idx) => (
          <div
            key={item.label}
            className={styles.statCard}
            ref={(el) => (statRefs.current[idx] = el)}
          >
            <div className={styles.statIcon}>{item.icon}</div>
            <div className={styles.statLabel}>{item.label}</div>
            <div className={styles.statValue}>
              {item.value}
              <span className={styles.statUnit}>{item.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <button className={styles.launchBtn} type="button" onClick={handleLaunch}>
        INITIATE LAUNCH SEQUENCE
      </button>

      <div className={styles.particleLayer}>{renderParticles()}</div>
    </section>
  )
}

function ClockBlock({ label, value, flash }) {
  return (
    <div className={`${styles.clockBlock} ${flash ? styles.flash : ""}`}>
      <div className={styles.clockValue}>{value}</div>
      <span className={styles.clockLabel}>{label}</span>
    </div>
  )
}
