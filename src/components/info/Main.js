import React from "react"
import './main.css'
import MenuItem from "./MenuItem"

const MainInfo = () => (
    <div className="main-info-wrapper">
<div className="main-info-header">
        <h2>Info and guides</h2>
    </div>
    <div className="main-info-body">
    <MenuItem path='/info/business-vs-individual' title='Business users vs individual users'/>
    <MenuItem path='/info/follow' title='Follow a business account'/>
    <MenuItem path='/info/contact' title='Become contacts with another user'/>
    <MenuItem path='/info/business-card' title='Create a digital business card'/>
        
    </div>
    </div>
)
    

export default MainInfo