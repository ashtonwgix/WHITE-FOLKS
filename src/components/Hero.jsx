import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { API_URL } from "../utils/api"



const Hero = () => {
    let navigate = useNavigate()

    // 3 states of posting data 
    const [Loading, setLoading] = useState("")
    const [Success, setSuccess] = useState("")
    const [Error, setError] = useState("")

    const [showVideo, setShowVideo] = useState(false)

    // function to handle submit
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("Please wait...")

        // form data
        const formdata = new FormData()

        try {
            const response = await axios.post(`${API_URL}/signin`, formdata)
            setSuccess(response.data.message)
            setLoading("")

            if (response.data.user) {
                // login success 
                localStorage.setItem("user", JSON.stringify(response.data.user))
                //  redirect user to homepage
                navigate("/")
            } else {
                // login failed 
                setSuccess(response.data.message)
            }

        } catch (error) {
            setError(error.message)
            setLoading("")
        }
    }

    return (
        <div className="hero-container">

            <div className="row justify-content-center">
                <div className="col-md-6 shadow p-4">
<h1 className='title'>Welcome to the Virtual Museum</h1>
<p className='title'>Discover timeless masterpieces from around the world.</p>

                    <div className='text-left'>
                        {/* explore button */}
                        <button className="btn btn-danger" onClick={() => setShowVideo(true)}>Enter Museum</button>

                        {/* Video Popup */}
                        {showVideo && (
                            <div className="video-popup">
                                <video width="600px"  autoPlay loop muted>
                                    <source src="/images/PixVerse_V6_Image_Text_360P_i__am_doing_a_proj.mp4" type="video/mp4" />
                                </video>

                                <button className='btn btn-danger' onClick={() =>setShowVideo(false)}>Close</button>
                            </div>

)}

                    </div>

                    {/* bind the states  */}

                    <h2 className="text-success">{Loading}</h2>
                    <h2 className="text-warning">{Success}</h2>
                    <h2 className="text-danger">{Error}</h2>
                    <form action="" onSubmit={handlesubmit}></form>
                </div>
            </div>
        </div>
    )
}

export default Hero