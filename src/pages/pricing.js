import React from "react"
import Layout from "../components/Layout"
import { SEO } from "../components/seo"
import Plans from "../components/pricing/Plans"
import PricingProductPage from "../components/pricing/PricingPage"

const PricingPage = () => (
<div>
   {/* <Header siteTitle="Home" /> */}
    <Layout pageTitle={'Pricing'}>
    <PricingProductPage />
    {/* <h4 style={{textAlign: 'center'}}>Coming soon...</h4> */}
    </Layout>
    
</div>
)

export default PricingPage

export const Head = () => (
    <SEO index={'none'}/>
  )