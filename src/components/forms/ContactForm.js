import React, { useState, useEffect, useRef } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from "yup"
import axios from 'axios'
import ReCAPTCHA from "react-google-recaptcha";
import { navigate } from 'gatsby';
import './contactForm.css'

const SignupSchema = Yup.object().shape({
   subject: Yup.string()
     .min(2, 'Too Short!')
     .max(70, 'Too Long!')
     .required('Required'),
   email: Yup.string()
     .email('Invalid email')
     .required('Required'),
     message: Yup.string()
     .required('Required')
 })

 
 const Basic = () => {
     
     const [captchaToken, setCaptchaToken] = useState(null)
     const [captchaTokenReceived, setCaptchaTokenReceived] = useState(false)
     const [successfulSend, setSuccessfulSend] = useState(false)

     const captchaRef = useRef(null)
     
     console.log('successfulSend ' + successfulSend)
     
     //Redirect on successful submit
    //  useEffect(() => {
        //  if(successfulSend === true) {
        //   let timer1 = setTimeout(() => {
        //     setSuccessfulSend(false)
        //     setCaptchaToken(null)
        //     setCaptchaTokenReceived(false)

        //   }, delay * 1000)
        
        //   return () => {
        //     clearTimeout(timer1)
        //   }

        // }

          
    
  // }, [successfulSend])
     
     const onChange =async (value) => {
         if(value) {
               console.log("Captcha value:", value)
         
         
        //  const params = {
        //      value
        //  }
         
        
        //      try {
        //      const verify = await axios.post('https://b8cme6ylnh.execute-api.ap-southeast-2.amazonaws.com/test/captcha', params)
        // console.log(verify.data)
             
             setCaptchaTokenReceived(true)
             setCaptchaToken(value)

             
        //  } catch (err) {
        //      console.log(err)
        //  }
         }

           
}
     
     const initialValues = { email: '', subject: '', message: ''}
     
     
     return (
   <div className="main">
     <Formik
       initialValues={initialValues}
       validationSchema={SignupSchema}
       onSubmit={async(values, {resetForm}) => {
         
             console.log(values)
             console.log('captchaTokenReceived ', captchaTokenReceived )
             if(captchaTokenReceived === true) {

              try{
                console.log('captcha received. Submitting ')
              const params = {...values, responseToken: captchaToken}
                const send = await axios({
      method: "post",
      url: 'https://b8cme6ylnh.execute-api.ap-southeast-2.amazonaws.com/test/form-submit',
      data: { params }
    })

    console.log('send ', send)
    //          .then(res => {
    //           console.log('response ', res)
      if (send.status === 200) {
       
        
        captchaRef.current.reset()
          
          setSuccessfulSend(true)
          setCaptchaTokenReceived(false)
            setCaptchaToken(null)
          resetForm()
          
          setTimeout(()=>{

            setSuccessfulSend(false)

          }, 5 * 1000)
          
          
      }

              } catch (err) {
                setSuccessfulSend(false)
                resetForm()
              }
              
              

             } else {
                    console.log('Captcha not verified')
                    setSuccessfulSend(false)
                    resetForm()
                } 
           
           
         
       }}
     >
        
         <Form className="form-container">
          <h3>Contact us</h3>
          <div className="form-group">
           <Field type="email" className="input-field" name="email" placeholder="email address"/>
           <ErrorMessage name="email" component="div" />
           </div>
           <div className="form-group">
           <Field name="subject" className="input-field" placeholder="subject"/>
           <ErrorMessage name="name" />
           </div>
           <div className="form-group">
           <Field as='textarea' className="input-field" name="message" placeholder="message"/>
           </div>
           
           <ReCAPTCHA
    sitekey="6LcSJFIpAAAAANPSDkboYHMXS2FyeBN7CoSPPO4m"
    ref={captchaRef}
    onChange={onChange}
           theme='light'
           tabindex={2}
  />
           {captchaTokenReceived? <button type="submit" className="button" >
             Submit
           </button> : <button type="submit" className="btn btn-primary" disabled>
             Submit
           </button>}
           
           
         </Form>
       
     </Formik>
     <div>
         {successfulSend ? "Thanks for sending. We'll be in touch" : null}
     </div>
   </div>
 )
 }
 
 export default Basic;