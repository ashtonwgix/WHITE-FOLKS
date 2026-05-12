import axios from "axios"
import React, {useState} from "react"
import { Link } from "react-router-dom"
import { API_URL } from "../utils/api"

const Signup=() =>{
    // declare our states here 
    const [username , setUsername]=useState("")
    const [email , setEmail]=useState("")
    const [password , setPassword]=useState("")
    const [phone , setPhone]=useState("")
    // 3 states of posting data 
    const [Loading , setLoading]=useState("")
    const [Success , setSuccess]=useState("")
    const[Error , setError]=useState("")
    // Strength state goes here 
    const[strength, setStrength] =useState("")

    // function to handle submit 
    const handlesubmit=async(e)=>{
        e.preventDefault()
        setLoading("Please wait..")

        // create empty digital envelope to store user inputs
        const formdata= new FormData()
        // append / add 

        formdata.append("username" , username)
        formdata.append("email" , email)
        formdata.append("password" , password)
        formdata.append("phone" , phone)

        try {
            const response = await axios.post(`${API_URL}/signup` , formdata)
            setSuccess(response.data.message)
            setLoading("")
        } catch (error) {
            setError(error.message)
            setLoading("")
        }
    }
    
    // step two of password strength 
    const checkPasswordStrength= (password) => {
        if  (password.length < 4) {
            setStrength('Weak')
        }else if (password.length < 8){
            setStrength("Medium")
        }else{
            setStrength("Strong")
                }
            }
        
    
 
    return(
        <div className="signup-container">

        <div className="row mt-4 justify-content-center">
            <div className="col-md-6 shadow p-4">
                <h1 className="text-danger text-center">Signup</h1>
                {/* bind the states */}
            <h2 className="text-success">{Loading}</h2>
            <h2 className="text-warning">{Success}</h2>
            <h2 className="text-danger">{Error}</h2>
                <form action="" onSubmit={handlesubmit}>
                    <input type="text" className="form-control" placeholder="Enter username" onChange={(e)=>setUsername(e.target.value)}/><br />
                    <input type="email" className="form-control" 
                    placeholder="Enter Email" onChange={(e)=>setEmail(e.target.value)}/><br/>
                    <input type="password" className="form-control"
                    placeholder="Enter Password" onChange={(e)=>{setPassword(e.target.value)  ;               checkPasswordStrength(e.target.value)

                    }} />
                     <br />

                    {password && (
                        <p
                            style={{
                                color:
                                 strength === "Weak"
                                 ? "red"
                                 : strength === "Medium"
                                 ? "orange"
                                 : "green"
                            }}>
                                Password Strength: {strength}
                            </p>
                    )

                    }

                    <input type="tel" className="form-control"
                    placeholder="Enter phone" onChange={(e)=>setPhone(e.target.value)}/> <br />
                    <button type='submit' className="btn btn-primary w-100" > Sign Up</button> <br /> <br />
                    <p className="text-warning text-center">Already have an account? <Link to="/signin">Sign in</Link></p>
                </form>
            </div>
            
        </div>
                    </div>
    )
}
export default Signup