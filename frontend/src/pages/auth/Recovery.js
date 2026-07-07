import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Recovery = () => {

  const [otp, setOtp] = useState('')

  const navigate = useNavigate()

  const email = localStorage.getItem('email')

  const otpVerify = async(e) => {
    e.preventDefault()
    try{
      const data = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({
          email,
          otp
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
      setTimeout(() => {
        navigate('/reset-password')
      }, 2000);
    }
    catch(error){
      console.log(error)
    }
  }

  return (
    <>
      < div className="container text-center mt-5 mb-5" >
        < div className="row justify-content-center" >

          <div className="col-10 col-sm-10 col-md-8 col-lg-5 reg1 text-light">
            <h2>Recovery</h2>
            <p>Enter OTP to recover password</p>
            <small>Enter 6 digit OTP sent to your email address</small>
            <form onSubmit={otpVerify}>
              <input type='text' placeholder='Enter OTP'  onChange={(e) => setOtp(e.target.value)} className='form-control bg-dark otprecover1 text-light mt-3'/><br /><br />
              <button type='submit' className='btn otprecover'>Recover</button>
            </form>

          </div>
        </div >
      </div>
    </>
  )
}

export default Recovery

// nodemailer library

