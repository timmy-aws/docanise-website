import { Link } from 'gatsby'
import React from "react"
import './demoInfo.css'

const DemoInfo = () => {

    
    return (
        
      
          <section className='demoInfoSection'>
        
        <div style={{padding:'20px'}}>
          {/* <p>We are currently accepting early users for the demo version of the app. 
          </p> */}
          <div style={{display: 'flex', justifyContent: 'center'}}>
          <p>We have released our Beta version!!!
          </p>
          </div>
          
            
            {/* <p>
            If you are:
             a business who wants to
            ensure customers always have easy access to any document you send them, reduce costs, save time and save resources
            </p> */}
            {/* <p>
            or;
            </p> */}
           

            
            {/* <p>
            an individual who wants to get all your documents sorted and organised automatically, please sign up, give it a spin and let us know your feedback.
            </p> */}
            <div style={{display: 'flex', justifyContent: 'center'}}>
            <p>Keep an eye on our socials for updates and, if you haven't already, head over to the app and signup for free.</p>
            </div>
            
            
            
        </div>
            
          
            </section>
      
    )
}




export default DemoInfo