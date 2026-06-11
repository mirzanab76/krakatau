import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { scrollState } from './scroll'
import Scene from './three/Scene.jsx'
import Loader from './components/Loader.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Why from './components/Why.jsx'
import Immersive from './components/Immersive.jsx'
import Menu from './components/Menu.jsx'
import Gallery from './components/Gallery.jsx'
import Stats from './components/Stats.jsx'
import Reviews from './components/Reviews.jsx'
import Visit from './components/Visit.jsx'
import Final from './components/Final.jsx'
import Footer from './components/Footer.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis
    let rafFn
    let onScroll

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
      window.__lenis = lenis
      lenis.on('scroll', (e) => {
        ScrollTrigger.update()
        scrollState.progress = e.progress || 0
      })
      rafFn = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(rafFn)
      gsap.ticker.lagSmoothing(0)
    } else {
      onScroll = () => {
        scrollState.progress = window.scrollY / (document.body.scrollHeight - window.innerHeight)
      }
      window.addEventListener('scroll', onScroll)
    }

    const onMove = (e) => {
      scrollState.pointer.x = e.clientX / window.innerWidth - 0.5
      scrollState.pointer.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', onMove)

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-animate]').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' },
        })
      })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.to('.hero .kanji', { opacity: 1, y: 0, duration: 1 })
        .to('.hero h1 .ch', { opacity: 1, y: 0, rotate: 0, duration: 1, stagger: 0.06 }, '-=0.5')
        .to('.hero .sub', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
        .to('.hero .desc', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to('.hero .cta', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')

      const canvas = document.querySelector('.bg-canvas')
      ScrollTrigger.create({
        trigger: '#about',
        start: 'top 70%',
        onEnter: () => gsap.to(canvas, { opacity: 0.3, duration: 0.7 }),
        onLeaveBack: () => gsap.to(canvas, { opacity: 1, duration: 0.7 }),
      })
      ScrollTrigger.create({
        trigger: '#immersive',
        start: 'top 75%',
        end: 'bottom 25%',
        onEnter: () => gsap.to(canvas, { opacity: 0.85, duration: 0.7 }),
        onLeave: () => gsap.to(canvas, { opacity: 0.3, duration: 0.7 }),
        onEnterBack: () => gsap.to(canvas, { opacity: 0.85, duration: 0.7 }),
        onLeaveBack: () => gsap.to(canvas, { opacity: 0.3, duration: 0.7 }),
      })
      ScrollTrigger.create({
        trigger: '.final',
        start: 'top 70%',
        onEnter: () => gsap.to(canvas, { opacity: 0.75, duration: 0.7 }),
        onLeaveBack: () => gsap.to(canvas, { opacity: 0.3, duration: 0.7 }),
      })
    })

    const timer = setTimeout(() => {
      setLoaded(true)
      ScrollTrigger.refresh()
    }, 700)

    return () => {
      clearTimeout(timer)
      ctx.revert()
      window.removeEventListener('pointermove', onMove)
      if (onScroll) window.removeEventListener('scroll', onScroll)
      if (rafFn) gsap.ticker.remove(rafFn)
      if (lenis) lenis.destroy()
    }
  }, [])

  return (
    <>
      <Loader done={loaded} />
      <div className="bg-canvas">
        <Scene />
      </div>
      <div className="grain" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Why />
        <Immersive />
        <Menu />
        <Gallery />
        <Stats />
        <Reviews />
        <Visit />
        <Final />
      </main>
      <Footer />
    </>
  )
}
