import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { toast } from 'react-toastify'

const Profile = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [contact, setContact] = useState('')

    const { token } = useContext(AuthContext)

    const getSingleUser = async () => {
        try {
            const user = await fetch('http://localhost:5000/api/user', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const res = await user.json()
            console.log(res)
            setName(res.user.name)
            setEmail(res.user.email)
            setContact(res.user.contact)

        }
        catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getSingleUser()
    }, [])

    const updateSingleUser = async (e) => {
        e.preventDefault()
        try {
            const data = await fetch('http://localhost:5000/api/user/update-profile', {
                method: 'PUT',
                body: JSON.stringify({
                    name,
                    contact
                }),
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            })
            const res = await data.json()
            if (!data.ok) {
                toast.error(res.msg)
                return
            }
            toast.success(res.msg)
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
                        <h4 className='text-center text-light'>PROFILE</h4>
                        <div className='card-body text-center'>
                            <form onSubmit={updateSingleUser} className=''>
                                <input className='form-control profile2' type='text' placeholder='Enter Your Name' value={name} onChange={(e) => setName(e.target.value)} /><br />
                                <input className='form-control profile2' type='email' placeholder='Enter Email' disabled value={email} /><br />
                                <input className='form-control profile2' type='text' placeholder='Enter Contact' value={contact} onChange={(e) => setContact(e.target.value)} /><br /><br />
                                <button className='btn btn-warning profile-btn'>Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Profile


