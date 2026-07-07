import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const AdminUsers = () => {

    const [printUsers, setPrintUsers] = useState([])
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [contact, setContact] = useState('')
    

    const [selectId, setSelectId] = useState('')
    
    const navigate = useNavigate()

    const { token, role, isAuth, loading } = useContext(AuthContext)

    const getUsersData = async () => {

        try {
            const data = await fetch('http://localhost:5000/api/admin/users', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const res = await data.json()
            console.log(res)
            setPrintUsers(res.user)
        }
        catch (error) {
            console.log(error)
        }

    }
    useEffect(() => {
        if (loading) return

        if (!isAuth) {
            // toast.error('Please login first')
            navigate('/login')
            return
        }
        if (role !== 'admin') {
            toast.error('Access denied')
            return
        }
        getUsersData()
    }, [loading, isAuth, role, token])

    const userDelete = async (id) => {
        try {
            const data = await fetch(`http://localhost:5000/api/admin/delete-user/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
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


    const getUserInModal = async (id) => {
        setSelectId(id)
        try {
            const data = await fetch(`http://localhost:5000/api/admin/user/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const res = await data.json()
            console.log(res)
            setName(res.user.name)
            setEmail(res.user.email)
            setContact(res.user.contact)

        }
        catch (error) {
            console.log(error)
        }
    }
    const updateUserInModal = async () => {
        try {
            const data = await fetch(`http://localhost:5000/api/admin/update-user/${selectId}`, {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    contact
                })

            })
            const res = await data.json()
            console.log(res)
            if (!data.ok) {
                toast.error(res.msg)
                return
            }
            toast.success(res.msg)
            getUsersData()

        }
        catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <table className='table table-bordered mt-5 text-center tableuser'>
                <thead>
                    <tr>
                        <th>S.no</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Contact</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody className='tableuser'>
                    {
                        printUsers.map((value, index, array) => {
                            return <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{value.name}</td>
                                <td>{value.email}</td>
                                <td>{value.contact}</td>
                                <td>
                                    <button className='btn edit me-2' data-bs-toggle="modal" data-bs-target="#myModal" onClick={() => getUserInModal(value._id)}>Edit</button>
                                    <button onClick={() => userDelete(value._id)} className='btn delete'>Delete </button>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
            <div className="modal fade" id="myModal">
                <div className="modal-dialog">
                    <div className="modal-content">


                        <div className="modal-header bg-info">
                            <h4 className="modal-title bg-info text-light">Edit User</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>

                        <div className="bg-light modal-body">
                            <input type='text' value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter Name' className='form-control useredit' /><br />
                            <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' disabled className='form-control' /><br />
                            <input type='text' value={contact} onChange={(e) => setContact(e.target.value)} placeholder='Enter Contact' className='form-control useredit' /><br />
                        </div>

                        <div className="modal-footer justify-content-center">
                            <button type="button" className="btn btn-success" data-bs-dismiss="modal" onClick={updateUserInModal}>Update</button>
                            <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Cancel</button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default AdminUsers