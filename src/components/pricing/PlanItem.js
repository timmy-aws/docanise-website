import React from 'react'
import styles from './PlanItem.module.css'

const PlanItem = ({ title, detail }) => {
    return (
        <div className="plan-item">
            <h4 className="plan-item-title">{title}</h4>
            <p className="plan-item-detail">{detail}</p>
        </div>
    )
}

export default PlanItem
