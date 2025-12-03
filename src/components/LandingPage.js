import React from 'react'
import './landingPage.css'
import PhoneImageClientOnly from './PhoneImageClientOnly'

const LandingContent = () => {

    const redirect = () => {
        window.open('https://app.docanise.com', '_blank')
    }

    const features = [
    { title: "Familiar look", text: "Just like your usual card on your phone." },
    { title: "Smart ", text: "Dynamic QR codes for sharing contact info and socials." },
    { title: "Customisable ", text: "Choose your colors and layout to suit your branding." },
    { title: "Designed for simplicity", text: "No complicated setup. Features that make sense." },
    { title: "Edit on PC", text: "Easy to edit on pc or on your mobile device." },
    { title: "Privacy by default", text: "No card is available via public url by default." }
  ]

  return (
    <div className="landing-content">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-inner">
          {/* <h1>Smarter Connections Start Here</h1>
          <p>
            Custom digital business cards for networkers. Build connections seemlessly.
    
          </p> */}
          <h1>Smart Business Cards </h1>
          <p>
            Professional digital cards for business owners and networkers.
    
          </p>

          <a className="cta-button" href="https://app.docanise.com" target="_blank" rel="noopener noreferrer">Get started</a>
        </div>
      </section>
    <PhoneImageClientOnly />
      {/* Features */}
      <section className="features-section">
        {/* <h2>Everything You Need to Connect</h2> */}
        <h2>Supercharge your networking</h2>
        <div className="features-grid">
          <div className="feature-box">
            <h3>Professional, customisable,  easy</h3>
            {/* <p>
              Instantly create a sleek, professional card. Share it via QR code or link
              at any time, anywhere.
            </p> */}
            <p>
              Create your custom, professional business card in seconds on PC or mobile. Update it any time. 
            </p>
          </div>
          {/* <div className="feature-box">
            <h3>🤝 Networking Events</h3>
            <p>
              Create and join in-person or virtual events. See who's attending 
              together with all their info. Follow up before, during or after the event.
            </p>
          </div> */}
          <div className="feature-box">
            <h3>Smart upgrade from your paper card</h3>
            <p>
              No lost cards. No printing. QR links to all your contact and social info are one tap away. 
            </p>
          </div>
        </div>
      </section>
       <section className="extra-features">
        <h2>Key Features</h2>
        <div className="extra-features-grid">
          {features.map((f, idx) => (
            <div key={idx} className="extra-feature-box">
              <h3>{f.icon} {f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bottom-cta">
        {/* <h2>Networking like it should be.</h2> */}
        <h2>Your smarter card is waiting for you.</h2>
        <p>Get started in seconds.</p>
        <a className="cta-button" href="https://app.docanise.com" target="_blank" rel="noopener noreferrer">Get Started</a>
      </section>
    </div>
  )
}

export default LandingContent
