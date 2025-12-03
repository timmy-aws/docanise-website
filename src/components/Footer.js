import { Link } from 'gatsby'
import React from "react"
import { footer, navItem } from './footer.module.css'
import { FaFacebookSquare, FaLinkedin, FaRegFileCode, FaSnapchat, FaYoutube } from "react-icons/fa"

const Footer = ({title}) => {

    const openLink=(url)=> {
      window.open(url, '_blank')
  }
    return (
        
      
          <footer className={footer}>
            <div>
            <p>© {new Date().getFullYear()} {title}</p>
            <div style={{display: 'flex', flexDirection: 'row', justifyContent:'center'}}>
            <Link to="/privacyPolicy" className={navItem}>Privacy policy</Link>
            </div>
            <div style={{display: 'flex', flexDirection: 'row', justifyContent:'center'}}>
              {/* <div>
              <FaRegFileCode style={{cursor: 'pointer', paddingLeft:'5px', paddingRight:'5px'}} onClick={(()=>openLink('https://app.docanise.com/users/UID-b2526bdf-eb79-4d25-93e2-0c8fa84da8ad'))}/>
              </div> */}
              <div >
              <FaLinkedin style={{cursor: 'pointer', paddingLeft:'5px', paddingRight:'5px'}} onClick={(()=>openLink('https://www.linkedin.com/company/docanise/'))} />
              </div>
              {/* <div>
              <Link to="/info/info-home" className={navItem}>?</Link>
              </div> */}
              
              {/* <div>
              <FaFacebookSquare style={{cursor: 'pointer', paddingLeft:'5px', paddingRight:'5px'}} onClick={(()=>openLink('https://www.facebook.com/docaniseapp'))} />
              </div> */}
            
            </div>
            </div>
            
          
            </footer>
      
    )
}




export default Footer