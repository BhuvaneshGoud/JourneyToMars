import { useEffect, useRef, useState } from "react"
import styles from "./SoundToggle.module.css"

export default function SoundToggle() {
  // Start muted so the first user click enables audio (avoids autoplay blocking).
  const [muted, setMuted] = useState(true)
  const ctxRef = useRef(null)
  const nodesRef = useRef(null)

  // Create a simple engine-like hum with Web Audio
  const startHum = async () => {
    if (ctxRef.current && nodesRef.current) return
    const ctx = new (window.AudioContext || window.webkitAudioContext)()

    // Base oscillator
    const osc = ctx.createOscillator()
    osc.type = "sawtooth"
    osc.frequency.value = 42

    // Second layer for texture
    const osc2 = ctx.createOscillator()
    osc2.type = "square"
    osc2.frequency.value = 21

    // LFO to gently wobble volume
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.4
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.08
    lfo.connect(lfoGain)

    // Gain envelope
    const gain = ctx.createGain()
    gain.gain.value = 0.0001 // start silent

    // Filter to soften
    const filter = ctx.createBiquadFilter()
    filter.type = "lowpass"
    filter.frequency.value = 400
    filter.Q.value = 0.7

    lfoGain.connect(gain.gain)
    osc.connect(filter)
    osc2.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc.start()
    osc2.start()
    lfo.start()

    // fade in
    gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.4)

    ctxRef.current = ctx
    nodesRef.current = { osc, osc2, lfo, gain }

    if (ctx.state === "suspended") {
      await ctx.resume()
    }
  }

  const stopHum = () => {
    if (!ctxRef.current || !nodesRef.current) return
    const { osc, osc2, lfo, gain } = nodesRef.current
    const ctx = ctxRef.current
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2)
    setTimeout(() => {
      osc.stop()
      osc2.stop()
      lfo.stop()
      ctx.close()
      ctxRef.current = null
      nodesRef.current = null
    }, 300)
  }

  useEffect(() => {
    if (!muted) {
      startHum()
    } else {
      stopHum()
    }
    return () => {
      stopHum()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted])

  return (
    <button
      type="button"
      className={`${styles.toggle} ${muted ? styles.muted : ""}`}
      onClick={() => setMuted((m) => !m)}
      aria-label={muted ? "Unmute" : "Mute"}
    >
      <span className={styles.icon}>{muted ? "🔇" : "🔊"}</span>
      {!muted && (
        <span className={styles.waves}>
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </span>
      )}
    </button>
  )
}
