import { useEffect, useMemo, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import styles from "./SpaceTravel.module.css"

gsap.registerPlugin(ScrollTrigger)

const MILESTONES = [
  {
    id: 1,
    day: "Day 1",
    title: "Earth Orbit",
    description:
      "We break free from Earth's gravity, reaching orbital velocity of 28,000 km/h. Looking back, Earth is a stunning blue marble suspended in the void.",
    icon: "🌍",
    sceneColor: "#1a3a5c",
    sceneBg: "radial-gradient(ellipse at center, #1a6896 0%, #0d1b2a 70%)",
  },
  {
    id: 2,
    day: "Day 30",
    title: "Lunar Flyby",
    description:
      "The Moon looms large as we use its gravity for a slingshot maneuver, gaining an extra 1.5 km/s of velocity — free energy from orbital mechanics.",
    icon: "🌕",
    sceneColor: "#2a2a3e",
    sceneBg: "radial-gradient(ellipse at center, #4a4a6e 0%, #0a0a15 70%)",
  },
  {
    id: 3,
    day: "Day 90",
    title: "Asteroid Belt",
    description:
      "Contrary to movies, the asteroid belt is mostly empty space. Still, our navigation AI tracks thousands of objects to plot our safe trajectory.",
    icon: "☄️",
    sceneColor: "#3a2a1a",
    sceneBg: "radial-gradient(ellipse at center, #5a4a2a 0%, #1a1005 70%)",
  },
  {
    id: 4,
    day: "Day 150",
    title: "Solar Storm",
    description:
      "A massive coronal mass ejection engulfs the ship. The crew retreats to the storm shelter as radiation readings spike. We endure for 18 hours.",
    icon: "☀️",
    sceneColor: "#5a2a00",
    sceneBg: "radial-gradient(ellipse at center, #ff6600 0%, #2a0800 70%)",
  },
  {
    id: 5,
    day: "Day 210",
    title: "Mars Approach",
    description:
      "The Red Planet grows from a distant star to a world filling our portholes. Olympus Mons — the solar system's tallest volcano — is now visible.",
    icon: "🔴",
    sceneColor: "#4a1a00",
    sceneBg: "radial-gradient(ellipse at center, #c1440e 0%, #1a0500 70%)",
  },
]

const SPACE_FACTS = [
  "Mars has the largest volcano in the solar system: Olympus Mons (21km tall)",
  "A day on Mars (sol) is 24 hours and 37 minutes",
  "Mars has two moons: Phobos and Deimos",
  "Average temperature on Mars: -63°C",
  "Mars gravity is 38% of Earth's — you'd weigh much less",
  "Light takes 3–22 minutes to travel from Earth to Mars",
  "Mars has seasons because its axis is tilted 25.2°",
  "The Valles Marineris canyon is as long as the United States",
]

export default function SpaceTravel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const dotRef = useRef(null)
  const sectionRef = useRef(null)
  const counterRef = useRef(null)

  const facts = useMemo(() => [...SPACE_FACTS, ...SPACE_FACTS], [])

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      const trackerTrigger = {
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom center",
        scrub: 1,
      }

      gsap.to(dotRef.current, {
        left: "100%",
        ease: "none",
        scrollTrigger: trackerTrigger,
      })

      const counter = { value: 0 }
      gsap.to(counter, {
        value: 228,
        scrollTrigger: trackerTrigger,
        ease: "none",
        snap: { value: 1 },
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = Math.round(counter.value).toString()
          }
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const renderScene = (idx) => {
    switch (idx) {
      case 0:
        return (
          <svg viewBox="0 0 200 200" className={styles.sceneSvg}>
            <defs>
              <radialGradient id="earthGrad" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#2f9ee5" />
                <stop offset="70%" stopColor="#1a3a5c" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="70" fill="url(#earthGrad)" />
            <path
              d="M70 110 C90 90 120 100 130 120 C115 125 95 130 70 110 Z"
              fill="#5cb85c"
              opacity="0.8"
            />
            <path
              d="M90 70 C110 60 125 80 120 95 C105 98 92 95 90 70 Z"
              fill="#7ad67a"
              opacity="0.7"
            />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#4fc3f7" opacity="0.35" strokeWidth="4" />
          </svg>
        )
      case 1:
        return (
          <svg viewBox="0 0 200 200" className={styles.sceneSvg}>
            <circle cx="120" cy="100" r="58" fill="#b7b7c8" />
            <circle cx="110" cy="90" r="8" fill="#9c9cb3" />
            <circle cx="130" cy="120" r="12" fill="#9a9ab1" />
            <circle cx="120" cy="100" r="64" fill="none" stroke="#6f6f8a" strokeWidth="4" opacity="0.4" />
          </svg>
        )
      case 2:
        return (
          <svg viewBox="0 0 200 200" className={styles.sceneSvg}>
            <polygon points="40,120 80,110 70,150" fill="#8b6b3c" />
            <polygon points="120,80 160,70 150,110" fill="#b48a55" />
            <polygon points="90,60 110,55 105,75" fill="#d9b574" />
          </svg>
        )
      case 3:
        return (
          <svg viewBox="0 0 200 200" className={styles.sceneSvg}>
            <g stroke="#ffae42" strokeWidth="3" strokeLinecap="round">
              <line x1="40" y1="160" x2="160" y2="40" />
              <line x1="70" y1="170" x2="170" y2="70" />
              <line x1="30" y1="120" x2="120" y2="30" />
            </g>
            <circle cx="150" cy="50" r="10" fill="#ffd27f" />
          </svg>
        )
      default:
        return (
          <svg viewBox="0 0 200 200" className={styles.sceneSvg}>
            <defs>
              <radialGradient id="marsGrad" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#e8651a" />
                <stop offset="80%" stopColor="#4a1a00" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="70" fill="url(#marsGrad)" />
            <path d="M70 120 C90 110 120 115 135 130" stroke="#f5c7a0" strokeWidth="4" opacity="0.6" />
            <circle cx="130" cy="60" r="12" fill="#f0e6d3" opacity="0.7" />
          </svg>
        )
    }
  }

  return (
    <section id="travel" className={styles.spaceTravel} ref={sectionRef}>
      {/* Distance tracker */}
      <div className={styles.distanceTracker}>
        <div className={styles.trackerLabel}>DISTANCE TRAVELED</div>
        <div className={styles.track}>
          <span className={styles.planet}>🌍</span>
          <span ref={dotRef} className={styles.trackerDot} />
          <span className={styles.planet}>🔴</span>
        </div>
        <div className={styles.counterRow}>
          <span ref={counterRef} className={styles.counterValue}>
            0
          </span>
          <span className={styles.counterUnit}>million km</span>
        </div>
      </div>

      {/* Marquee facts */}
      <div className={styles.marqueeWrapper}>
        <div className={styles.marqueeTrack}>
          {facts.map((fact, idx) => (
            <div key={idx} className={styles.factCard}>
              <span className={styles.factBorder} />
              {fact}
            </div>
          ))}
        </div>
      </div>

      {/* Main grid */}
      <div className={styles.grid}>
        <div className={styles.timeline}>
          {MILESTONES.map((milestone, idx) => (
            <div key={milestone.id} className={styles.milestoneRow}>
              <button
                type="button"
                className={`${styles.milestoneNode} ${
                  idx === activeIndex ? styles.milestoneNodeActive : ""
                }`}
                onClick={() => setActiveIndex(idx)}
                aria-label={milestone.title}
              >
                {idx === activeIndex && <span className={styles.nodePulse} />}
              </button>
              {idx < MILESTONES.length - 1 && <span className={styles.connector} />}
              <div className={styles.milestoneText}>
                <div className={styles.day}>{milestone.day}</div>
                <div className={styles.title}>{milestone.title}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.portholeWrap}>
          <div className={styles.porthole}>
            <div className={styles.portholeInner}>
              {MILESTONES.map((milestone, idx) => (
                <div
                  key={milestone.id}
                  className={styles.portholeScene}
                  style={{
                    opacity: idx === activeIndex ? 1 : 0,
                    background: milestone.sceneBg,
                  }}
                >
                  {renderScene(idx)}
                </div>
              ))}
            </div>
            <div className={styles.outerRing} />
          </div>
          <div key={activeIndex} className={styles.sceneText}>
            <div className={styles.sceneTitle}>{MILESTONES[activeIndex].icon} {MILESTONES[activeIndex].title}</div>
            <p className={styles.sceneDesc}>{MILESTONES[activeIndex].description}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
