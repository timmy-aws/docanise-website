import React from "react"
import './main.css'

const BusinessVsIndividualInfoComponent = () => (
    <div className="main-info-wrapper">
<div className="main-info-header">
        <h2>Business account vs Individual account</h2>
        </div>
        <div className="main-info-body">
            <div>
            <p>There are some differences between an individual account and a business account.</p>
            <p>Business accounts:</p>
            <p>Can be followed by other users.</p>
            <p>Can add public documents.</p>
            <p>Can add business location, website, social links, phone number to their public profile.</p>
            <p>Can become contacts with other users.</p>
            <p>Can follow other business accounts.</p>
            <p>Can add associated staff to allow them to create a digital business card. *The staff member must be a contact of the business to do this*</p>
            <br/>
            <p>Individual accounts:</p>
            <p>Cannot be followed by other users.</p>
            <p>Cannot add public documents.</p>
            <p>Can add general location, social links to their public profile.</p>
            <p>Can become contacts with other users.</p>
            <p>Can follow business accounts.</p>
            </div>
        </div>

        
    </div>
)
    

export default BusinessVsIndividualInfoComponent