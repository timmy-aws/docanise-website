import React from 'react'
import './Plans.css'
import PlanItem from './PlanItem'

const Plans = () => {

    const individualStandardPlan = [
        {title: 'Document management', details: 'Unlimited document uploads and sharing to get sorted with all your important info in one place'},
        {title: 'Document receive', details: 'Get documents sent directly to you by business users'},
        {title: 'Folders', details: 'Sort your documents into folders and share with another user'},
        {title: 'Groups', details: 'Create a group and share docs. Great for families, friends, teams'},
        {title: 'Storage to 10GB'}
    ]

    const businessStandardPlan = [
        {title: 'Business listing', details: 'Your business profile listing so users can find you'},
        {title: 'Document send', details: 'Directly send documents to followers and contacts'},
        {title: 'Public documents', details: 'Make documents public with notifications sent to all followers. Newsletters, specials, updates etc.'},
        {title: 'Folders', details: 'Sort your documents into folders and share with another user'},
        {title: 'Groups', details: 'Create a group and share docs. Great for teams'},
        {title: 'Storage to 200GB'}
    ]

    const individualProPlan = [
        {details: 'Coming soon'}
    ]

    const businessProPlan = [
        {details: 'Coming soon'}
    ]

    return (
        <div className="pricing-page">
            {/* <div className="announcement">
                <p>
                    Our app is currently free to use for all users with no payment info required to signup. 
                    
                </p>
                <p>
                Pricing will be introduced in the future and indicative plans are shown below. 
                </p>
            </div> */}
            <h1 className="pricing-page-header">Pricing Plans</h1>
            <div className="plans-section">
                /* Individual Plans Section */
                <div className="plan-category">
                    <h2>Individual</h2>
                    <div className="plan-details">
                        <div className="plan-card">
                            <h3>Standard</h3>
                            <p>Free</p>
                            {individualStandardPlan.map((item, i) => {
                                return <PlanItem key={i} title={item.title} detail={item.details}/>
                            })}
                        </div>
                        <div className="plan-card">
                            <h3>Pro</h3>
                            <p>$11 per month (incl. GST)</p>
                            <p className="free-trial">One month free trial</p>
                            <div style={{paddingTop: '20px', textAlign:'center'}}>
                            
                                <p>Coming soon..rumoured to include AI features and huge storage</p>
                            
                            </div>
                        </div>
                    </div>
                </div> 
                {/* Business/Organisation Plans Section */}
                <div className="plan-category">
                    <h2>Business / Organisation</h2>
                    <div className="plan-details">
                        <div className="plan-card">
                            <h3>Standard</h3>
                            <p>$22 per month per user (incl. GST)</p>
                            <p className="free-trial">One month free trial</p>
                            {businessStandardPlan.map((item, i) => {
                                return <PlanItem key={i} title={item.title} detail={item.details}/>
                            })}
                        </div>
                        <div className="plan-card">
                            <h3>Pro</h3>
                            <p>$44 per month per user (incl. GST)</p>
                            <p className="free-trial">One month free trial</p>
                            <div style={{paddingTop: '20px', textAlign:'center'}}>
                            
                            <p>Coming soon..rumoured to include AI features and huge storage</p>
                            
                            </div>
                            
                        </div>
                    </div>
                </div> 
            </div> 
        </div>
    )
}

export default Plans
