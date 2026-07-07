import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Email = () => {

  const [email, setEmail] = useState('')

  const navigate = useNavigate()

  const sendEmail = async (e) => {
    e.preventDefault()
    if (!email) {
      toast.error('Please enter your email')
      return
    }

    try {
      const data = await fetch('http://localhost:5000/api/auth/send-otp', {
        method: 'POST',
        body: JSON.stringify({
          email
        }),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      const res = await data.json()
      if (!data.ok) {
        toast.error(res.msg || 'Unable to send OTP')
        return
      }
      toast.success(res.msg)
      localStorage.setItem('email', email)
      setTimeout(() => {
        navigate('/recovery')
      }, 3000)
    }
    catch (error) {
      toast.error('Failed to send OTP. Please try again')
    }
  }


  return (
    <>
      < div className="container text-center mt-5 mb-5" >
        <div className="row justify-content-center">
          <div className="col-10 col-sm-10 col-md-8 col-lg-5 reg1">
            <h2 className='text-center text-light'>Recovery</h2>
            <form onSubmit={sendEmail} className='text-center'>
              <input type='email'  placeholder='Enter Registered Email' className='form-control bg-dark text-light otprecover1 mt-3' onChange={(e) => setEmail(e.target.value)} /><br /><br />
              <button type='submit' className='btn otprecover'>Continue</button>
            </form>
          </div>
        </div>
      </div >

    </>
  )
}

export default Email




