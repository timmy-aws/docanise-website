

import React from "react"
// import Header from "../components/header"
import Basic from "../components/forms/ContactForm"
import Layout from "../components/Layout"
import { SEO } from "../components/seo"

const ContactPage = () => (
<div>
   {/* <Header siteTitle="Home" /> */}
    <Layout>
    <Basic />
    </Layout>
    
</div>
)

export default ContactPage

export const Head = () => (
    <SEO index={'none'}/>
  )
