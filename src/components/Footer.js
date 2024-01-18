import PropTypes from "prop-types"
import React from "react"
import {footer } from './footer.module.css'

const Footer = ({title}) => {

    console.log('title ', title)
    return (
        
      <footer>
          <footer className={footer}>
            <div>
            <p>© {new Date().getFullYear()} {title}</p>
            </div>
          
            </footer>
      </footer>
    )
}




export default Footer