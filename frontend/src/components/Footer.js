import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <>
            <div className="box mb-3">

                <div className="container mt-5">
                    <div className="mensiq mt-5">
                        <h3>MENSIQ</h3>
                    </div>
                    <div className="row text-light">
                        <div className="col-md-3 mt-2">
                            <h5>Address</h5>
                            <span>2904 Tasty Avenue</span>
                            <p>Quincy, MA 02169</p>
                        </div>
                        <div className="col-md-3 mt-2">
                            <h5>Contacts</h5>
                            <span>123-456-7890</span>
                            <p>info@mensiq.com</p>
                        </div>
                        <div className="col-md-3 mt-2">
                            <h5>Navigation</h5>
                            <div>
                                <span><Link className="f2" to='/'>Home</Link></span><br />
                                <span><Link className="f2" to='/about'>About</Link></span><br />
                                <span><Link className="f2" to='/product'>Product</Link></span>
                                <p><Link className="f2" to='/login'>Login</Link></p>
                            </div>
                        </div>
                        <div className="col-md-3 mt-5">
                            <p>Subscribe to our newsletter</p>
                            <form>
                                <div className="input-group">
                                    <input type="email" className="form-control mail" placeholder="Enter Your Mail" />
                                    <button className="btn subscribe">Subscribe</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div className="text-center end mb-4">
                <p>Designed by <a className="name" rel="noopener noreferrer" href="https://github.com/shubh857" target="_blank">Shubham Padihar</a></p>
            </div>
        </>
    )
}

export default Footer