import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from "react-router-dom"
const Mpesapament = () => {
    const { singleproduct } = useLocation().state || {}
    const imagepath = "http://ashtonhiggs.alwaysdata.net/static/images/"

    // declare your states here 
    const [phone, setPhone] = useState("")
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    // function to make payment 
    const handesubmit = async (e) => {
        e.preventDefault()
        setLoading("please wait...")

        // develop empty digital envelope 
        const formdata = new FormData()
        // append 
        formdata.append("phone", phone)
        formdata.append("amount", singleproduct.product_cost)
        try {
            const response = await axios.post("http://ashtonhiggs.alwaysdata.net/api/mpesa_payment", formdata)
            setSuccess(response.data.message)
            setLoading("")
        } catch (error) {
            setError("Something went wrong")
            setLoading("")

        }
    }
    return (
        <div className="mpesapayment-container">

            <div>
                <div className="row justify-content-center">
                    <h1 className="text-danger text-center">Make payment - Lipa na Mpesa</h1>
                    <div className="col-md-8 card shadow p-4 bg-dark text-center">
                        <img src={imagepath + singleproduct.product_photo} alt="" style={{ height: "300px", objectFit: "cover" }} />

                        <div className="card-body">
                            <h1 className="text-success">{singleproduct.product_name}</h1>
                            <p className='text-danger'>{singleproduct.product_description}</p>
                            <b className="text-warning">ksh{singleproduct.product_cost}</b>
                            <br />
                            <form action="" onSubmit={handesubmit}>
                                {/* bind the states  */}
                                <h2 className="text-success">{loading}</h2>
                                <h2 className="text-warning">{success}</h2>
                                <h2 className="text-danger">{error}</h2>

                                <input type="tel" placeholder="Enter phone +254 xxx xxx xxx" className="form-control" onChange={(e) => setPhone(e.target.value)} /><br />
                                <button className="btn btn-danger w-100" type="submit">Make Payment</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Mpesapament
