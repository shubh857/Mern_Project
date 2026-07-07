import React, { useState } from 'react'
import { toast } from 'react-toastify'

const Contact = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [subject, setSubject] = useState('')
    const [message, setMessage] = useState('')

    const sendDetail = async(e) => {
        e.preventDefault()
        try{
            const data = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                body: JSON.stringify({
                    name,
                    email,
                    subject,
                    message
                }),
                headers: {
                    'Content-Type' : 'application/json'
                }
            })
            const res = await data.json()
            if(!data.ok) {
                toast.error(res.msg)
                return
            }
            toast.success(res.msg)
            setName('')
            setEmail('')
            setSubject('')
            setMessage('')
        }
        catch(error) {
            console.log(error)
        }
    }

  return (
    <>
    <div className="container text-center mt-5 mb-3 contactmargin">
            <div className="row justify-content-center">
                <div className="col-10 col-sm-10 col-md-8 col-lg-5 reg1 pb-3">
                    <h3 className="text-light">Contact Us</h3>
                    <form onSubmit={sendDetail}> 
                        <input className="form-control login1 mt-4" value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Enter Your Full Name"></input><br />
                        <input className="form-control login1" value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter Your Email Address"></input><br />
                        <input className="form-control login1" type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Enter Subject"></input><br />
                        <textarea className="form-control login1" value={message} onChange={(e) => setMessage(e.target.value)} type="text" rows="4" cols="60" placeholder="Enter Your Message"></textarea><br /><br />
                        <button className="btn login2 ps-4 pe-4">Submit</button><br/><br/>
                    </form>
                </div>
            </div>
        </div>
    </>
  )
}

export default Contact