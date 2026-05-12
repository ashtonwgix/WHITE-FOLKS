
import axios from 'axios'
import React, {useState} from 'react'
import { Link, useNavigate } from "react-router-dom"
import { API_URL } from "../utils/api"


const Signin=()=>{
    let navigate = useNavigate();
    // declare the two states here
    const[email , setEmail]= useState("")
    const[password , setPassword]= useState("")
    // Three states of posting data
    const [loading , setLoading]=useState("")
    const[success , setSuccess]=useState("")
    const [error , setError] = useState("")
    // function to handle submit
    const handlesubmit = async(e)=>{
        e.preventDefault()
        setLoading("Please wait...")

        // form data
    const formdata = new FormData()
    // appending 
    formdata.append("email", email)
    formdata.append("password" , password)

    try{
        const response = await axios.post (`${API_URL}/signin` , formdata)
        setSuccess(response.data.message)
        setLoading("")
        // if login/signin is successful we save user to local storage 
        // NB: redirect user to homepage(getproducts)
        if(response.data.user){
            // login success 
        localStorage.setItem("user" , JSON.stringify(response.data.user)) 
        //  redirect user to homepage
        navigate("/")
        }else{
            // login failed 
            setSuccess(response.data.message            )
        }

    }catch(error) {
        setError(error.message)
        setLoading("")
       }
    }

    return(
        <div className="signin-container">

        <div className="row mt-2 justify-content-center">
            <div className="col-md-6 shadow p-4">
                <h1 className='text-danger text-center'>Sign in</h1>
                {/* bind the states  */}
                <h2 className="text-success">{loading}</h2>
                <h2 className="text-warning">{success}</h2>
                <h2 className="text-danger">{error}</h2>
                <form action="" onSubmit={handlesubmit}>

                <input type="email" placeholder="Enter Email" className="form-control" onChange={(e)=>setEmail(e.target.value)}/> <br />
                <input type="password" placeholder="Enter Password" className="form-control" onChange={(e)=>setPassword(e.target.value)}/> <br />

                <button className="btn btn-primary w-100">Sign In</button> <br /> <br />
                <p className='text-warning text-center'>Don't have an account?<Link to="/signup">Sign up</Link></p>

                </form>
            </div>
         
        </div>
        </div>
    )
}
export default Signin