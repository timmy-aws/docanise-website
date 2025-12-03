import React from 'react'
// import PhoneImage from './PhoneImage'

// export default function PhoneImageClientOnly() {
//   if (typeof window === 'undefined') return null
//   return <PhoneImage />
// }

// PhoneImageClientOnly.jsx
import { useState, useEffect } from "react"
import PhoneImage from "./PhoneImage"

export default function PhoneImageClientOnly() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <div style={{ minHeight: "600px", width: "100%" }} className="phone-image-wrapper">
      {isClient && <PhoneImage />}
    </div>
  )
}