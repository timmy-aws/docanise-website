import * as React from 'react'
import { Link, useStaticQuery, graphql} from 'gatsby'
import { container, navbar, navItem, headerImage, main } from './layout.module.css'
import { StaticImage } from 'gatsby-plugin-image'
import Footer from './Footer'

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
  return (
    <div>
<div className={container}>
        <div className={headerImage}>
        <StaticImage src='../images/docanise-slogan.png' alt='Docanise slogan'/>
        </div>
        
              <div className={navbar}>
          <Link to="/" className={navItem}>Home</Link>
        <Link to="/contact" className={navItem}>Contact</Link>
        {/* <a href="#" className={navItem} style={{cursor: 'pointer'}}>App</a> */}
        
      </div>
          <div>
          {children}
          </div>
        
    
    </div>
    
    <Footer title={data.site.siteMetadata.title}/>
    </div>
  )
}

export default Layout