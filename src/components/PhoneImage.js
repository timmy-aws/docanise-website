import React, { useState, useEffect, useRef } from 'react'
import { StaticImage } from 'gatsby-plugin-image'
import './PhoneImage.css'
import backgroundImage from '../images/networking-image2.png'

const PhoneImage = () => {
  const [index, setIndex] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) {
      console.warn('⚠️ Ref not yet attached')
      return
    }

    const handleScroll = () => {
      const rect = section.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const progress = 1 - rect.bottom / (windowHeight + rect.height)
      const clamped = Math.max(0, Math.min(1, progress))
      let newIndex = 0
      if (clamped > 0.33 && clamped <= 0.66) newIndex = 1
      else if (clamped > 0.66) newIndex = 2
      setIndex(newIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    // <div ref={sectionRef} className="image-section" style={{ backgroundImage: `url(${backgroundImage})` }}>
    //     {/* <div ref={sectionRef} className="image-section"> */}
    //   <div className={`image-layer ${index === 0 ? 'visible' : ''}`}>
    //     <StaticImage src="../images/main-title-card.png" alt="Image 1" />
    //   </div>

    //   <div className={`image-layer ${index === 1 ? 'visible' : ''}`}>
    //     <StaticImage src="../images/main-socials-card.png" alt="Image 2" />
    //   </div>

    //   <div className={`image-layer ${index === 2 ? 'visible' : ''}`}>
    //     <StaticImage src="../images/main-qr-card.png" alt="Image 3" />
    //   </div>
    // </div>
    <div ref={sectionRef} className="image-section">
      <StaticImage
        src="../images/networking-image2.png"
        alt="Networking background"
        placeholder="blurred"
        layout="fullWidth"
        formats={["auto", "webp", "avif"]}
        className="background-image"
      />
        {/* <div ref={sectionRef} className="image-section"> */}
      <div className={`image-layer ${index === 0 ? 'visible' : ''}`}>
        <StaticImage src="../images/main-title-card.png" alt="Image 1" />
      </div>

      <div className={`image-layer ${index === 1 ? 'visible' : ''}`}>
        <StaticImage src="../images/main-socials-card.png" alt="Image 2" />
      </div>

      <div className={`image-layer ${index === 2 ? 'visible' : ''}`}>
        <StaticImage src="../images/main-qr-card.png" alt="Image 3" />
      </div>
    </div>
  )
}

export default PhoneImage
