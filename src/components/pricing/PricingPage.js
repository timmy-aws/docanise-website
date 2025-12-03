import React, { useState } from 'react'
import { TiTick } from "react-icons/ti"
import './PricingPage.css'

const PricingProductPage = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly')

  const isMonthly = billingPeriod === 'monthly'

  const handleToggle = () => {
    setBillingPeriod(isMonthly ? 'yearly' : 'monthly')
  }

  const handleRedirect = () => {
    window.open('https://app.docanise.com/checkout', '_blank')
  }

  return (
    <div className="pricing-container">
      <h1 className="pricing-title">Choose Your Plan</h1>
      {/* <p className="pricing-subtitle">Simple pricing. Cancel anytime.</p> */}

      <div className="billing-toggle">
        <span className={!isMonthly ? 'inactive' : ''}>Monthly</span>
        <label className="switch">
          <input type="checkbox" checked={!isMonthly} onChange={handleToggle} />
          <span className="slider"></span>
        </label>
        <span className={isMonthly ? 'inactive' : ''}>Yearly</span>
      </div>

      <div className="pricing-grid">
        {/* Free Plan */}
        {/* <div className="pricing-card">
          <h2 className="plan-name">Free</h2>
          <p className="plan-price">$0<span>/month</span></p>
          <ul className="features-list">
            <li>✅ Create your business or personal profile</li>
            <li>✅ Digital business card</li> */}
            {/* <li>✅ Attend up to one meeting per month</li>
            <li>✅ Host up to one meeting per month</li> */}
            
            {/* <li>❌ Advanced analytics</li>
            <li>❌ Priority support</li> */}
          {/* </ul> */}
          {/* <button className="select-button">Get Started</button> */}
        {/* </div> */}

        {/* Standard Plan */}
        <div className="pricing-card featured">
          <h2 className="plan-name">Standard</h2>
          <p className="plan-price">
            {isMonthly ? '$8.80' : '$84.15'}
            <span>/{isMonthly ? 'month $AUD (incl. GST)' : 'year $AUD (incl. GST)'}</span>
          </p>
          <ul className="features-list">
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><TiTick  size='32px' style={{ color: "#336381" }}/> 7 day free trial</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><TiTick  size='32px' style={{ color: "#336381" }}/> Customisable digital business card</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><TiTick  size='32px' style={{ color: "#336381" }}/> Editable on PC or smart phone</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><TiTick  size='32px' style={{ color: "#336381" }}/> Easy-share QR code for contact details</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><TiTick  size='32px' style={{ color: "#336381" }}/> Easy-share QR codes for all socials</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><TiTick  size='32px' style={{ color: "#336381" }}/> Familiar business card look</li>
            {/* <li>✅ Attend unlimited events</li>
            <li>✅ Host up to one meeting per month</li> */}
            {/* <li>✅ Up to two staff members</li>
            <li>✅ Create up to two business accounts</li> */}
          </ul>
          <button className="select-button primary" onClick={handleRedirect}>
            {isMonthly ? 'Login and subscribe' : 'Login and subscribe'}
          </button>
        </div>
        {/* <div className="pricing-card featured">
          <h2 className="plan-name">Pro</h2>
          <p className="plan-price">
            {isMonthly ? '$POA' : '$POA'} */}
            {/* <span>/{isMonthly ? 'month $AUD' : 'year $AUD'}</span> */}
          {/* </p>
          <ul className="features-list">
            <li> .</li>
            <li> .</li> */}
            {/* <li>✅ Host unlimited meetings</li> */}
            {/* <li>✅ Unlimited staff</li>
          </ul>
          <button className="select-button primary">
            {isMonthly ? 'Contact us' : 'Contact us'}
          </button>
        </div> */}
      </div>
    </div>
  )
}

export default PricingProductPage
