import { useEffect, useRef } from 'react'
import Logo from '../assets/Logo.webp'

import './Hero.css'

function Hero() {
  const cursorRef = useRef(null)

  useEffect(() => {
    function moveCursor(event) {
      const cursor = cursorRef.current
      cursor.style.left = `${event.clientX}px`
      cursor.style.top = `${event.clientY}px`
      cursor.style.visibility = 'visible'
    }

    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])
  return (
    <main>
      <div className="Logo">
        <img src={Logo} alt="Logo" className="logo-main" width="1526" height="1258" fetchPriority="high" />
        <img src={Logo} alt="" className="logo-blur" width="1526" height="1258" fetchPriority="high" aria-hidden="true" />
      </div>
      <h1>
        <span className="heading-text">Not ready yet :)</span>
        <span className="glow" aria-hidden="true">Not ready yet :)</span>
      </h1>
      <img ref={cursorRef} className="custom-cursor" src="/cursor.png" alt="" aria-hidden="true"/>
    </main>
  )
}

export default Hero
