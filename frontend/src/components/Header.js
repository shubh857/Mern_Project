import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
    const { isAuth, logout } = useContext(AuthContext)

    const handleLogout = () => {
        logout()
    }

    return <>
        <nav className="navbar navbar-expand-md mb-4 mt-5">
            <div className="container">

                <button
                    className="navbar-toggler text-light"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapsibleNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>


                <div className="collapse navbar-collapse text-center justify-content-center" id="collapsibleNavbar">
                    <ul className="navbar-nav heads ">
                        <li className="nav-item">
                            <NavLink className='head1' to='/'>Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className='head1' to='/about'>About</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className='head1' to='/product'>Product</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className='head1' to='/contact'>Contact</NavLink>
                        </li>
                        {
                            !isAuth ? (
                                <>
                                    <li className="nav-item">
                                        <NavLink className='head1' to="/register">Register</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className='head1' to="/login">Login</NavLink>
                                    </li>
                                </>
                            ) : (
                                <li className="nav-">
                                    <NavLink className='logout' to='/login' onClick={handleLogout}>Logout</NavLink>
                                </li>
                            )
                        }

                    </ul>


                </div>
            </div>
        </nav>
        <div className="text-center mb-5">
            <h3><Link className="mensiq" to='/'>MENSIQ</Link></h3>
        </div>

    </>
}

export default Header