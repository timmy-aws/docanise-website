import React from "react"
import { Link } from 'gatsby'
import './main.css'

const MenuItem = ({path, title}) => {
    console.log('path ', path)

    return(

<div className="feature-item ">
                <Link to={path} style={{textDecoration: 'none', color: '#2d2d2d'}}>
            {title}
            </Link> 
                </div>
    )
}

export default MenuItem