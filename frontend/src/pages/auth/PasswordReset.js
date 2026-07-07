import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const PasswordReset = () => {

  const [newPassword, setnewPassword] = useState('')
  const [confirm_password, setConfirmPassword] = useState('')
  const [email, setEmail] = useState(localStorage.getItem('email'))

  // const email = localStorage.getItem('email')   //or simply you can define it in state and use 'email'

  const navigate = useNavigate()

  const changePassword = async (e) => {
    e.preventDefault()

    if (!newPassword || !confirm_password) {
      toast.error('Both fields are required')
      return
    }
    if (newPassword.length < 6) {
      toast.error('Pasword must be atleast 6 characters long')
      return
    }
    try {
      const data = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          email,
          newPassword,
          confirm_password
        }),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      const res = await data.json()
      if (!data.ok) {
        toast.error(res.msg)
        return
      }
      toast.success(res.msg)
      navigate('/login')
    }
    catch (error) {
      console.log(error)
    }

  }

  return (
    <>
      <div className="container text-center mt-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-10 col-sm-10 col-md-8 col-lg-5 reg1">
            <h3 className='text-light mb-5'>Reset Password</h3>
            <form onSubmit={changePassword}>
              <input className='form-control reset text-light' onChange={(e) => setnewPassword(e.target.value)} type='password' placeholder='New Password' /><br />
              <input className='form-control reset text-light' onChange={(e) => setConfirmPassword(e.target.value)} type='password' placeholder='Confirm Password' /><br /><br />
              <button className='btn resetbtn' type='submit'>Reset</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default PasswordReset




// qclp meml wbun pgce