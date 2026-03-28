import { Suspense, lazy, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "@studio-freight/lenis"
import Loader from "./components/Loader/Loader"
import Navbar from "./components/Navbar/Navbar"
import ProgressBar from "./components/ProgressBar/ProgressBar"
import StarField from "./components/StarField/StarField"
import SoundToggle from "./components/SoundToggle/SoundToggle"
import CursorGlow from "./components/CursorGlow/CursorGlow"
import Hero from "./sections/Hero/Hero"
import Countdown from "./sections/Countdown/Countdown"
import "./App.css"

const SpaceTravel = lazy(() => import("./sections/SpaceTravel/SpaceTravel"))
const Landing = lazy(() => import("./sections/Landing/Landing"))
const Exploration = lazy(() => import("./sections/Exploration/Exploration"))

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothWheel: true,
      smoothTouch: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    lenis.on("scroll", ScrollTrigger.update)

    return () => lenis.destroy()
  }, [])

  return (
    <>
      <Loader isVisible={loading} />
      <StarField />
      <ProgressBar />
      <CursorGlow />
      <SoundToggle />
      <Navbar />
      <main>
        <Hero />
        <Countdown />
        <Suspense fallback={<div style={{ height: "100vh" }} />}>
          <SpaceTravel />
        </Suspense>
        <Suspense fallback={<div style={{ height: "100vh" }} />}>
          <Landing />
        </Suspense>
        <Suspense fallback={<div style={{ height: "100vh" }} />}>
          <Exploration />
        </Suspense>
      </main>
    </>
  )
}

export default App
