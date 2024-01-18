import * as React from "react"
// import { useStaticQuery, graphql } from 'gatsby'
import Layout from '../components/Layout'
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
        <p>We are changing the way businesses, organisations and individuals send, 
          receive and manage their documents.</p>
          <p>Docanise helps users reduce paper, reduce email clutter and connect with others.</p>
          <p>We are currently seeking initial users to sign on to our demo. If you are:
             a business who wants to 
            reduce costs, save time and help make life easier for customers; 
            or an individual who wants to get all your documents easily organised, please  <a href="https://app.docanise.com" target="_blank">sign up</a>  and we will be in contact.
            </p>
     </Layout>
      
      
    </div>
  )
}

export default IndexPage

// export const Head = () => <title>Home Page</title>
