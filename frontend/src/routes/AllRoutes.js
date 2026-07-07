import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import Product from "../pages/Product";
import WithoutFooterLayout from "./WithoutFooterLayout";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import AdminLayout from "../pages/admin/AdminLayout";
import AddProduct from "../pages/admin/AddProduct";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageProduct from "../pages/admin/ManageProduct";
import ProtectedRoute from "./ProtectedRoute";
import Profile from "../pages/user/Profile";
import Email from "../pages/auth/Email";
import Recovery from "../pages/auth/Recovery";
import PasswordReset from "../pages/auth/PasswordReset";
import Contact from "../pages/user/Contact";
import SingleProduct from "../pages/SingleProduct";

const AllRoutes = () => {
    return (
        <>  
            <BrowserRouter>
                <Routes>
                    <Route path='/' element={
                        <Layout >
                            <Home />
                        </Layout>
                    }></Route>
                    <Route path='/about' element={
                        <Layout>
                            <About />
                        </Layout>
                    }></Route>
                    <Route path='/product' element={
                        <Layout>
                            <Product />
                        </Layout>
                    }></Route>
                    <Route path='/contact' element={
                        <WithoutFooterLayout>
                            <Contact />
                        </WithoutFooterLayout>
                    }></Route>
                    <Route path='/register' element={
                        <WithoutFooterLayout>
                            <Register />
                        </WithoutFooterLayout>
                    }></Route>
                    <Route path='/login' element={
                        <WithoutFooterLayout>
                            <Login />
                        </WithoutFooterLayout>
                    }></Route>
                    <Route path='/profile' element={
                        <WithoutFooterLayout>
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        </WithoutFooterLayout>
                    }>
                    </Route>

                    <Route path='/admin' element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />}></Route>
                        <Route path='users' element={<AdminUsers />}></Route>
                        <Route path='add-product' element={<AddProduct />}></Route>
                        <Route path='manage-product' element={<ManageProduct />}></Route>
                    </Route>
                    <Route path='/forgot-password' element={<Email />}></Route>
                    <Route path='/recovery' element={<Recovery />}></Route>
                    <Route path='/reset-password' element={<PasswordReset />}></Route>
                    <Route path='/product/:id' element={<SingleProduct />}></Route>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default AllRoutes

