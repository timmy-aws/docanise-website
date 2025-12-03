import React from "react"
import "./HowItWorks.css" // Import the corresponding CSS file

const HowItWorks = () => {
  return (
    <section className="how-it-works-section">
      <div className="how-it-works-content">
        <h2>How It Works</h2>
        <p>
          You get documents sent either by paper or email.
          Hard to find when you need them? 
          Docanise fixes that. Here's an example transaction:
        </p>
        <div className="steps">
        <div className="step">
          <div className="step-box">
          <h3>Step 1: Customer follows a business' profile in docanise </h3>
          <p>Look up the business or scan a QR code on display at the business premises. Click 'Follow'. Done.</p>
          </div>
        </div>
        <div className="step">
          <div className="step-box">
          {/* <h3>Step 2: Business scans a qr code on the customer's phone. </h3>
          <p>Customer's Docanise profile is displayed with prompt to send the document by uploading and clicking 'Send'.</p> */}
          <h3>Step 2: Business sends the document to the customer</h3>
          <p>Business scans a qr code on the customer's phone. Is directed to customer's Docanise profile. Upload and click 'Send'.</p>
          </div>
        </div>
        <div className="step">
          <div className="step-box">
          <h3>Step 3: Customer instantly receives a notification</h3>
          <p>The document is received by the customer in the app and stored with the business' profile. No piece of paper to carry around or email to lose track of :)</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks