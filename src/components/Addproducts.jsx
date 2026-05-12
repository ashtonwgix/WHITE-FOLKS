import axios from "axios"
import { useNavigate } from "react-router-dom"
import React,{useState} from "react"
import { API_URL } from "../utils/api"


const Addproducts =()=>{
    const navigate = useNavigate()
    // declare the states here 
    const[product_name , setProduct_name] = useState("")
    const [product_description , setProduct_description]=useState("")
    const[product_cost , setProduct_cost]=useState("")
    const[product_photo , setProduct_photo]=useState("")
    const [loading , setLoading]=useState("")
    const [success , setSuccess]=useState("")
    const[error , setError]=useState("")

    // function to handle submit
    const handlesubmit = async (e)=>{
        e.preventDefault()
        setLoading("Please wait...")

        const formdata = new FormData ()

        formdata.append("product_name" , product_name)
        formdata.append("product_description" , product_description)
        formdata.append("product_cost" , product_cost)
        formdata.append("product_photo" , product_photo)

        try{
            const response =await axios.post(`${API_URL}/addproducts`,formdata)
            setSuccess(response.data.message)
            setLoading("")

            if (response.data.user){
                localStorage.setItem("user" , JSON.stringify(response.data.user))
            navigate("/")
            }else{
                setSuccess(response.data.message)
            }
        }catch(error){
            setError(error.message)
            setLoading("")
        }
        }

    return(
        <div className="addproducts-container">

        <div className="row justify-content-center mt-2">
            <div className="col-md-8 shadow p-4">
                <h1 className="text-danger text-center">Add Products</h1>
                {/* bind the states  */}
                <h2 className="text-success">{loading}</h2>
                <h2 className="text-warning">{success}</h2>
                <h2 className="text-danger">{error}</h2>
                <form action="" onSubmit={handlesubmit}>

                <input type="text" className="form-control" placeholder="Enter Product Name" onChange={(e)=>setProduct_name(e.target.value)}/><br />
                <textarea name="" id="" placeholder="Enter Description" className="form-control" onChange={(e)=>setProduct_description(e.target.value)}></textarea><br />
                    <input type="number" className="form-control"
                    placeholder="Enter Cost" onChange={(e)=>setProduct_cost(e.target.value)} /> <br />
                    <input type="file" className="form-control"
                    placeholder="Choose file" onChange={(e)=>setProduct_photo(e.target.files[0])}/> <br />
                <button className="btn btn-primary w-100" type="submit">Add product</button>

                </form>

            </div>
        </div>
        </div>
    )
}
export default Addproducts  