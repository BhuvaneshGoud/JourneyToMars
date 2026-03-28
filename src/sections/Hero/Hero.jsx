import { useEffect, useRef } from "react"
import gsap from "gsap"
import styles from "./Hero.module.css"

const ASTRONAUT_IMG =
  "https://pngimg.com/uploads/astronaut/astronaut_PNG36.png"
const MARS_IMG =
  "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1200&q=80"

export default function Hero() {
  const labelRef = useRef(null)
  const journeyRef = useRef(null)
  const marsRef = useRef(null)
  const subRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()
    tl.from(labelRef.current, { opacity: 0, y: -20, duration: 0.4 })
      .from(journeyRef.current, { opacity: 0, x: -80, duration: 0.6 })
      .from(marsRef.current, { opacity: 0, x: 80, duration: 0.6 }, "-=0.4")
      .from(subRef.current, { opacity: 0, y: 30, duration: 0.5 })
      .from(btnRef.current, { opacity: 0, y: 15, duration: 0.4 })
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const handleWaypoint = () => scrollToSection("travel")

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.backGlow} />

      <div className={styles.heroLayout}>
        <div className={styles.copyCard}>
          <div className={styles.cardTopRow}>
            <span ref={labelRef} className={styles.missionLabel}>
              MISSION: ARES-7
            </span>
            <button
              className={styles.getStarted}
              type="button"
              onClick={() => scrollToSection("countdown")}
            >
              GET STARTED
            </button>
          </div>

          <h1 className={styles.title}>
            <span ref={journeyRef}>JOURNEY</span>
            <span ref={marsRef} className={styles.mars}>
              TO MARS
            </span>
          </h1>

          <p ref={subRef} className={styles.subtitle}>
            228 Million Kilometers. One Giant Leap for Humanity.
          </p>

          <div className={styles.actions}>
            <button
              ref={btnRef}
              className={styles.btn}
              type="button"
              onClick={() => scrollToSection("countdown")}
            >
              BEGIN MISSION
              <span className={styles.btnIcon}>🚀</span>
            </button>
            <button
              className={styles.secondary}
              type="button"
              onClick={() => scrollToSection("travel")}
            >
              View Mission Plan
            </button>
          </div>

          <div className={styles.miniGallery}>
            <span>Waypoints:</span>
            {["Earth Orbit", "Lunar Slingshot", "Mars Orbit"].map((item) => (
              <button
                key={item}
                type="button"
                className={styles.galleryChip}
                onClick={handleWaypoint}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.visual}>
          <img className={styles.astronaut} src={ASTRONAUT_IMG} alt="Astronaut" />

          <div className={styles.planetCard}>
            <img src={MARS_IMG} alt="Mars surface" />
            <div className={styles.planetOverlay}>
              <div className={styles.planetTopRow}>
                <span className={styles.pin}>●</span>
                <span className={styles.tag}>Land place</span>
              </div>
              <div className={styles.planetCenter}>
                <div className={styles.ring}></div>
                <button
                  type="button"
                  className={styles.circleBtn}
                  onClick={() => scrollToSection("travel")}
                  aria-label="Open mission plan"
                >
                  ↗
                </button>
              </div>
              <div className={styles.planetMeta}>
                <div className={styles.price}>$4 mln</div>
                <div className={styles.date}>210 Days • Sol 210</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
