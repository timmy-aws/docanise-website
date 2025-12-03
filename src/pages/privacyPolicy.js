import React from "react"
// import Header from "../components/header"
import Footer from "../components/Footer"
import Layout from "../components/Layout"
import { SEO } from "../components/seo"

const PrivacyPolicy = () => (
    <div>
   {/* <Header siteTitle="Home" /> */}
    <Layout>
    <div>
      <h1>Privacy Policy</h1>
      <p>Last Updated: 15/07/25</p>
      
      <h2>1. Information We Collect:</h2>
      <p>
        1.1 <strong>User-Provided Information:</strong> When you sign up for an account, we collect your name and email address. Other contact details may be added optionally such as phone number, or location to help users find you.
      </p>
      {/* <p>
        1.2 <strong>Documents:</strong> Our service allows you to store documents online. These documents are encrypted and stored on AWS servers located in Australia.
      </p> */}

      {/* Add other sections as needed */}

      <h2>2. How We Use Your Information:</h2>
      {/* <p>
        2.1 <strong>Document Storage:</strong> We use the information, including the documents you upload, to provide you with our online storage services.
      </p> */}
      <p>
        2.1 <strong>Communication:</strong> We may use your contact information to communicate with you about our services, updates, and important notices.
      </p>
      <h2>3. Information Sharing:</h2>
      {/* <p>
        3.1 <strong>Service Providers:</strong> We may share your information with third-party service providers that help us operate and improve our services. These providers are bound by confidentiality agreements.
      </p> */}
      <p>
        3.1 <strong>Legal Compliance:</strong> We may disclose your information if required by law or in response to valid legal requests.
      </p>

      <h2>4. Security:</h2>
      <p>
        4.1 <strong>Data Security:</strong> We implement reasonable security measures to protect your information from unauthorized access and disclosure.
      </p>
      <p>
        4.2 <strong>Encryption:</strong> Info is encrypted during transmission and while stored on AWS servers.
      </p>

      <h2>5. Your Choices:</h2>
      <p>
        5.1 <strong>Account Settings:</strong> You can manage your account settings and privacy preferences through your account dashboard.
      </p>
      <p>
        5.2 <strong>Data Deletion:</strong> You can request the deletion of your account and associated data by contacting us.
      </p>

      {/* Add other sections as needed */}

      {/* Repeat the structure for other sections in your privacy policy */}

      <h2>6. Changes to this Privacy Policy:</h2>
      <p>
        6.1 <strong>Updates:</strong> We may update this Privacy Policy from time to time. Any changes will be posted on our website, and the date of the last update will be revised.
      </p>

      <h2>7. Contact Us:</h2>
      <p>
        If you have any questions or concerns about our Privacy Policy, please contact us.
      </p>
    </div>
    </Layout>
</div>
)

export default PrivacyPolicy

export const Head = () => (
  <SEO index={'none'}/>
)