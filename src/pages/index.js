import * as React from "react"
// import { useStaticQuery, graphql } from 'gatsby'
import { SEO } from "../components/seo"
import Layout from '../components/Layout'
import Feature from '../components/Feature'
import Hero from '../components/Hero'
import DemoInfo from '../components/DemoInfo'
import LandingContent from "../components/LandingPage"
// import { StaticImage } from 'gatsby-plugin-image'

const IndexPage = () => {
  // const data = useStaticQuery(graphql`
  //   query {
  //     site {
  //       siteMetadata {
  //         siteUrl
  //         title
  //       }
  //     }
  //   }
  // `)


  return (
    <div>

      {/* <h4>{data.site.siteMetadata.siteUrl}</h4> */}
      <Layout pageTitle={'Home'}>
        {/* <Hero />
        <Feature /> */}
        <LandingContent />
        {/* <DemoInfo /> */}
        
     </Layout>
      
      
    </div>
  )
}

export default IndexPage

export const Head = () => (
  <SEO index={'all'}/>
)
