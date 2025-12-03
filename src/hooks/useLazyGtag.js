import React from "react"
import { useEffect } from "react"

export default function useLazyGtag() {
  useEffect(() => {
    const loadGtag = () => {
      if (document.getElementById("gtag-script")) return

      // GA4 script
      const script = document.createElement("script")
      script.id = "gtag-script"
      script.src = "https://www.googletagmanager.com/gtag/js?id=G-K4DQV71KBH"
      script.async = true
      document.body.appendChild(script)

      // Initialize GA4
      window.dataLayer = window.dataLayer || []
      function gtag() {
        window.dataLayer.push(arguments)
      }
      gtag("js", new Date())
      gtag("config", "G-K4DQV71KBH", { send_page_view: true })

      // Remove event listeners after first trigger
      document.removeEventListener("scroll", loadGtag)
      document.removeEventListener("click", loadGtag)
      document.removeEventListener("keydown", loadGtag)
    }

    // Listen for first user interaction
    document.addEventListener("scroll", loadGtag, { once: true })
    document.addEventListener("click", loadGtag, { once: true })
    document.addEventListener("keydown", loadGtag, { once: true })

    return () => {
      document.removeEventListener("scroll", loadGtag)
      document.removeEventListener("click", loadGtag)
      document.removeEventListener("keydown", loadGtag)
    }
  }, [])
}
