import * as React from 'react'
import { FaShop, FaUser } from "react-icons/fa6"
import './feature.css'

const Feature = () => (
   
<div className="iconSection">
<div className="iconSectionContent">
<div className="icon">
    <p>Business / Organisations</p>
    <FaShop size={70} color='#2d2d2d'/>
</div>
 {/* <p>Send documents directly to customers in the app. No paper no email.</p>
 <p>Upload newsletters, promos etc to your profile page. Notifications are instantly sent to all your followers and contacts.</p>
 <p>Save on stationery costs and reduce wastage.</p>
 <p>Connect with new and existing customers.</p> */}
 <p>Free signup.</p>
  <p>Create a digital business card in minutes. Update whenever you need.</p>
  <p>Create and attend networking events with contact info for all attendees shared.</p>
  <p>Add staff for easy digital business card and event profile creation.</p>
 <div className="buttonSection">
   {/* <a className="button purple" href = "#"
>More Info Soon</a>   */}
 </div>

</div>
 <div className="iconSectionContent">
<div className="icon">
 <p>Individuals</p>
 <FaUser size={70} color='#2d2d2d'/>
 </div>
 {/* <p>Receive documents directly from businesses stored and sorted by business contact. </p>
 <p>View public documents added by your favourite businesses</p>
 <p>Manage and share documents with your contacts.</p>
 <p>Search for other users, follow or add contacts.</p> */}
 <p>Free signup.</p>
 <p>Get a digital business card as an employee</p>
 <p>Attend networking events and share your profile with other attendees</p>
 <p>More features coming soon</p>
 <div>
 <div className="buttonSection">
{/* <a className="button purple" href = "#"
>More Info Soon</a> */}
</div>
</div>
</div>
  
</div>

)

export default Feature