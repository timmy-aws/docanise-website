// import * as React from "react"
// import { useStaticQuery, graphql } from 'gatsby'
// import { useForm } from 'react-hook-form'
// import Layout from '../components/Layout'
// import { form } from './contact.module.css'

// const Contact = () => {
//   const data = useStaticQuery(graphql`
//     query {
//       site {
//         siteMetadata {
//           siteUrl
//           title
//         }
//       }
//     }
//   `)

//   const { register, handleSubmit, errors } = useForm()

//   const onSubmit = async (event) => {
//     event.preventDefault()
//     console.log('Form data:', event)
//   }

//   console.log(data)
//   return (
//     <div>

//       {/* <h4>{data.site.siteMetadata.siteUrl}</h4> */}
//       <Layout pageTitle={'Contact'}>
//         <h4>{`${data.site.siteMetadata.title}`}</h4>
//         <form method="post" action="#" className="form" >
//   <label>
//     Name
//     <input type="text" name="name" id="name" />
//   </label>
//   <label>
//     Email
//     <input type="email" name="email" id="email" required />
//   </label>
//   <label>
//     Subject
//     <input type="text" name="subject" id="subject" required />
//   </label>
//   <label>
//     Message
//     <textarea name="message" id="message" rows="5" required />
//   </label>
//   <button type="submit">Send</button>
//   <input type="reset" value="Clear" />
// </form>
//       </Layout>
      
      
//     </div>
//   )
// }

// export default Contact

// export const Head = () => <title>Home Page</title>

import React from "react"
// import Header from "../components/header"
import Footer from "../components/Footer"
import Basic from "../components/forms/ContactForm"
import Layout from "../components/Layout"

const ContactPage = () => (
<div>
   {/* <Header siteTitle="Home" /> */}
    <Layout>
    <Basic />
    </Layout>
    <Footer siteTitle="Home" />
</div>
)

export default ContactPage
