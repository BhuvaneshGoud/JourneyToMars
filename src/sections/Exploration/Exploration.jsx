import { useEffect, useMemo, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Modal from "../../components/Modal/Modal"
import styles from "./Exploration.module.css"

gsap.registerPlugin(ScrollTrigger)

const SITES = [
  {
    id: 1,
    name: "Olympus Mons",
    emoji: "🌋",
    tagline: "Tallest Volcano in the Solar System",
    frontDesc: "Rise 21km above the Martian plains",
    detail:
      "Olympus Mons stands 21.9 km tall — nearly 3x the height of Mount Everest. Its base spans 600km. Formed over billions of years of volcanic activity, it remains geologically young by planetary standards. Our team will study its lava tubes for potential shelter sites.",
    stats: { height: "21.9km", width: "600km", age: "~25M years" },
    color: "#8b2500",
  },
  {
    id: 2,
    name: "Valles Marineris",
    emoji: "🏔️",
    tagline: "The Grand Canyon of Mars",
    frontDesc: "A canyon stretching 4,000km across",
    detail:
      "Valles Marineris dwarfs the Grand Canyon — stretching 4,000km long, 200km wide, and 7km deep. Formed by tectonic rifting and erosion, its layered walls hold billions of years of Mars geological history. The canyon may once have held liquid water.",
    stats: { length: "4,000km", depth: "7km", width: "200km" },
    color: "#5c3317",
  },
  {
    id: 3,
    name: "Jezero Crater",
    emoji: "💧",
    tagline: "Ancient Lake — Prime for Life Search",
    frontDesc: "Once a thriving delta lake system",
    detail:
      "3.5 billion years ago, Jezero was a lake fed by ancient rivers. The delta deposits contain layered sediments that could preserve signs of ancient microbial life. The Perseverance rover has already found organic molecules here — we're going deeper.",
    stats: { diameter: "49km", age: "3.5B years", depth: "250m" },
    color: "#1a4a6e",
  },
  {
    id: 4,
    name: "Polar Ice Cap",
    emoji: "🧊",
    tagline: "Water Ice: Future Fuel Source",
    frontDesc: "Billions of tons of water ice",
    detail:
      "Mars' north polar ice cap holds enough water ice to cover the planet in 1.1m of water. Mixed with CO₂ dry ice (which sublimes seasonally), the poles are key to future colonization — water for drinking, oxygen extraction, and rocket fuel production.",
    stats: { waterVol: "1.6M km³", size: "1,000km", temp: "-125°C" },
    color: "#2a4a6e",
  },
  {
    id: 5,
    name: "Ancient Riverbeds",
    emoji: "🌊",
    tagline: "Proof of Liquid Water History",
    frontDesc: "Mars once had rivers and oceans",
    detail:
      "Dried riverbeds snake across Mars for thousands of kilometers, proof that liquid water once carved its surface. 3–4 billion years ago, Mars may have had a Northern Ocean. Our mission will drill into riverbed sediments seeking fossilized biosignatures.",
    stats: { length: "2,000km", age: "3-4B years", depth: "30m" },
    color: "#1a3a5c",
  },
  {
    id: 6,
    name: "Base Camp Alpha",
    emoji: "🏕️",
    tagline: "Humanity's First Home on Mars",
    frontDesc: "Where the future of humanity begins",
    detail:
      "Base Camp Alpha is our landing site — chosen for flat terrain, proximity to water ice, and natural radiation shielding from a nearby cliff face. Pressurized habitat modules, solar arrays, and a greenhouse will support a crew of 6 for 500+ sols.",
    stats: { area: "500m²", crew: "6", power: "200kW" },
    color: "#2a1a4a",
  },
]

export default function Exploration() {
  const [selectedSite, setSelectedSite] = useState(null)
  const confettiRef = useRef(null)
  const sectionRef = useRef(null)

  const confettiColors = useMemo(
    () => ["#c1440e", "#e8651a", "#4fc3f7", "#f0e6d3"],
    []
  )

  useEffect(() => {
    if (!confettiRef.current) return
    const pieces = confettiRef.current.querySelectorAll(`.${styles.confetti}`)
    gsap.fromTo(
      pieces,
      { opacity: 1, y: 0, x: 0, rotation: 0 },
      {
        y: () => gsap.utils.random(-120, -260),
        x: () => gsap.utils.random(-200, 200),
        rotation: () => gsap.utils.random(-180, 180),
        opacity: 0,
        duration: () => gsap.utils.random(1.2, 1.8),
        ease: "power2.out",
        stagger: 0.03,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "bottom bottom",
          once: true,
        },
      }
    )
  }, [])

  return (
    <section id="exploration" className={styles.exploration} ref={sectionRef}>
      <div className={styles.header}>
        <h2>EXPLORING THE RED PLANET</h2>
        <p>Six Sites. Six Discoveries. One Mission.</p>
      </div>

      <div className={styles.grid}>
        {SITES.map((site) => (
          <div key={site.id} className={styles.cardContainer}>
            <div className={styles.cardInner} style={{ "--card-color": site.color }}>
              <div className={styles.cardFront}>
                <div className={styles.emoji}>{site.emoji}</div>
                <h3>{site.name}</h3>
                <p className={styles.tagline}>{site.tagline}</p>
                <p className={styles.frontDesc}>{site.frontDesc}</p>
                <span className={styles.exploreCta}>EXPLORE →</span>
              </div>
              <div className={styles.cardBack}>
                <div className={styles.backTop}>
                  <span className={styles.backEmoji}>{site.emoji}</span>
                  <h4>{site.name}</h4>
                </div>
                <p className={styles.detail}>{site.detail}</p>
                <div className={styles.statsRow}>
                  {Object.entries(site.stats).map(([k, v]) => (
                    <span key={k} className={styles.statPill}>
                      {k}: {v}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className={styles.viewBtn}
                  onClick={() => setSelectedSite(site)}
                >
                  VIEW DETAILS
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.finale}>
        <div className={styles.flagWrapper}>
          <div className={styles.flagPole} />
          <div className={styles.flag}>
            <span>ARES-7</span>
          </div>
        </div>
        <h3 className={styles.finaleTitle}>HUMANITY HAS REACHED MARS</h3>
        <p className={styles.finaleSub}>
          Mission Duration: 210 Days | Distance: 228 Million KM | Crew: All Safe
        </p>
        <div className={styles.confettiLayer} ref={confettiRef}>
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className={styles.confetti}
              style={{ background: confettiColors[i % confettiColors.length] }}
            />
          ))}
        </div>
        <button className={styles.shareBtn} type="button">
          SHARE THE MISSION
        </button>
      </div>

      <Modal site={selectedSite} onClose={() => setSelectedSite(null)} />
    </section>
  )
}
