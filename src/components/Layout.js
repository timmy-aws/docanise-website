import * as React from 'react'
import { Link, useStaticQuery, graphql} from 'gatsby'
import { container, navbar, navItem, headerImage } from './layout.module.css'
import { StaticImage } from 'gatsby-plugin-image'
import Footer from './Footer'
import useLazyGtag from '../hooks/useLazyGtag'
const Layout = ({ pageTitle, children }) => {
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
  useLazyGtag()
  return (
    <div>
<div className={container}>
        <div className={headerImage}>
        <StaticImage src='../images/logo-192x192.png' alt='Docanise'/>
        </div>
        
              <div className={navbar}>
          <Link to="/" className={navItem}>Home</Link>
          {/* <Link to="/about" className={navItem}>About</Link> */}
          <Link to="/pricing" className={navItem}>Pricing</Link>
        <Link to="/contact" className={navItem}>Contact</Link>
        <a href="https://app.docanise.com" className={navItem} style={{cursor: 'pointer'}} target="_blank">App</a>
        {/* <Link to="/info/info-home" className={navItem}>?</Link> */}
      </div>
          <main>
          {children}
          </main>
        
    
    </div>
    
    <Footer title={data.site.siteMetadata.title}/>
    </div>
  )
}

export default Layout