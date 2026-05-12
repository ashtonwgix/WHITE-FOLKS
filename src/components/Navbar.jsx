import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { canUseAdminDashboard } from '../utils/adminAuth'

const Navbar = () => {

    // state goes here
    const [user, setUser] = useState(null)

    const [open, setOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const loggedUser = JSON.parse(localStorage.getItem("user") || "null")
        setUser(loggedUser)
    }, [location.pathname])

    const logout = () => {
        localStorage.removeItem("user")
        setUser(null)
    }


    return (
        <section class="row">
            <div class="col-md-12">
                {/* <!-- a nav with navbar content  --> */}
                <nav class="navbar navbar-expand-md bg-light">
                    <a href="/" class="navbar-brand text-warning">WhiteFolks</a>
                    <button class="navbar-toggler" data-bs-target="#navbarcollapse" data-bs-toggle="collapse">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    {/* <!-- a division containing the links  --> */}
                    <div class="collapse navbar-collapse" id="navbarcollapse">
                        <div class="navbar-nav">
                            <a href="/hero" class="nav-link">Home</a>
                            <a href="/addproducts" class="nav-link">Add product</a>
                            <a href="/" class="nav-link">Get product</a>
                            <a href="/favorites" class="nav-link">Wish list</a>
                            {canUseAdminDashboard(user) && (
                                <a href="/admin" class="nav-link">Admin</a>
                            )}
                        </div>
                        <div className='ms-auto'>
                            {/* conditional rendering goes here  */}
                            {user ? (
                                <>
                                    <span className='nav-link'>
                                        welcome {user.name}
                                    </span>
                                    <button onClick={logout} className='btn btn-danger'>
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <div
                                    onClick={() => setOpen(!open)}
                                    style={{ cursor: "pointer", position: "relative", marginLeft: "auto" }}>

                                    <span>👤Account</span>

                                    {open && (
                                        <div
                                            style={{
                                                position: "absolute",
                                                top: "30px",
                                                right: "0px",
                                                backgroundColor: "white",
                                                padding: "10px",
                                                borderRadius: "8px",
                                                border: "1px solid black"
                                            }}>
                                            <p onClick={() => window.location.href = "/signin"}>Sign in</p>
                                            <p onClick={() => window.location.href = "/signup"}>Sign up</p>
                                        </div>
                                    )}

                                </div>
                            )}
                        </div>




                    </div>
                </nav>

            </div>
        </section>
    )
}

export default Navbar