import React from "react"
import "./FeatureList.css" // Import the corresponding CSS file

const FeatureList = ({ features }) => {
  return (
    <div className="feature-list">
      <h2>Key Features</h2>
      <div className="feature-container">
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <strong>{feature.title}:</strong> {feature.description}
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeatureList;