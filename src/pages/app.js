import * as React from "react"
import { useStaticQuery, graphql } from 'gatsby'
import Layout from '../components/Layout'
import { StaticImage } from 'gatsby-plugin-image'

const App = () => {
  const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          siteUrl
          title
        }
      }
    }
  `)
  
  return (
    <div>

      {/* <h4>{data.site.siteMetadata.siteUrl}</h4> */}
      <Layout pageTitle={'Home'}>
        <h4>{`${data.site.siteMetadata.title}`}</h4>
        <p>App placeholder</p>
        
      </Layout>
      
      
    </div>
  )
}

export default App

// export const Head = () => <title>Home Page</title>
