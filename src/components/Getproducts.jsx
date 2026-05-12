import axios from "axios"
import React, { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import Carousel from "./Carousel";
import Footer from "./Footer";
import { isFavorite, toggleFavorite } from "../utils/favoritesStorage";

const Getproducts = () => {
    let navigate = useNavigate();
    const location = useLocation()

    // declare our states here 
    const [loading, setLoading] = useState("")
    const [products, setProducts] = useState([])
    const [error, setError] = useState("")
    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem("user") || "null")
    )
    const [favTick, setFavTick] = useState(0)

    // define the state here
    const [search, setSearch] = useState("")

    // load more state
    const [visiblecount, setVisiblecount] = useState(8)

    // filter logics goes here
    const filtered_products = products.filter((item) =>
        item.product_name.toLowerCase().includes(search.toLowerCase()) ||
        item.product_description.toLowerCase().includes(search.toLowerCase()))

    // function to get product
    const Getproducts = async () => {
        setLoading("Please wait...")
        try {
            const response = await axios.get("https://ashtonhiggs.alwaysdata.net/api/getproducts")
            setProducts(response.data)
            setLoading("")
        } catch (error) {
            setError(error.message)
            setLoading("")
        }
    }
    // call the function 
    useEffect(() => {
        Getproducts()

    }, [])

    useEffect(() => {
        setUser(JSON.parse(localStorage.getItem("user") || "null"))
    }, [location.pathname])

    const imagepath = "https://ashtonhiggs.alwaysdata.net/static/images/"

    const handleFavoriteClick = (e, singleproduct) => {
        e.stopPropagation()
        const u = JSON.parse(localStorage.getItem("user") || "null")
        if (!u) {
            navigate("/signin")
            return
        }
        toggleFavorite(u, singleproduct)
        setFavTick((t) => t + 1)
    }

    return (
        <div className="getproducts-container" data-fav-tick={favTick}>

            <div className="row">
                {/* search  bar goes here */}
                <div className="row-justify-content-center  mt-3 mb-3">
                    <input type="Search" placeholder="Search products here..." className="form-control w-50 mx-auto" onChange={(e) => setSearch(e.target.value)} />
                </div>
                {/* carousel goes here */}
                <Carousel />
                <h1 className="text-danger text-center">Art Pieces</h1>
                {/* bind the states  */}
                <h2 className="text-warning">{loading}</h2>
                <h2 className="text-success">{error}</h2>
                {/* map here  */}
                {filtered_products.slice(0, visiblecount).map((singleproduct) => {

                    const favorited = Boolean(user) && isFavorite(user, singleproduct)
                    return (

                        <div className="col-md-3 mb-4" key={singleproduct.product_id ?? singleproduct.id ?? singleproduct.product_name}>
                            <div className="card shadow h-100 btn  btn-warning position-relative">

                                <button
                                    type="button"
                                    className="btn btn-sm btn-light position-absolute top-0 end-0 m-2 rounded-circle shadow-sm"
                                    title={user ? (favorited ? "Remove from wish list" : "Add to wish list") : "Sign in to save favorites"}
                                    aria-label="Wish list"
                                    onClick={(e) => handleFavoriteClick(e, singleproduct)}
                                >
                                    {favorited ? "♥" : "♡"}
                                </button>
                                {/* image goes here */}
                                <img src={imagepath + singleproduct.product_photo} alt="" style={{ height: "180px", objectFit: "cover" }} />
                                <div className="card-body text-center">
                                    <h3 className="text-success">{singleproduct.product_name}</h3>
                                    <p className="text-black">{singleproduct.product_description}</p>
                                    <b className="text-danger">ksh{singleproduct.product_cost}</b> <br />
                                    <button className="btn btn-outline-success" onClick={() => navigate("/makepayment", { state: { singleproduct } })}>Purchase now</button>
                                </div>
                            </div>
                        </div>
                    )
                })}

                {/* load more button */}
                <div className="row justify-content-center">
                    <button className="btn btn-danger w-25" onClick={() => setVisiblecount(visiblecount + 8)}>Load more</button><br />
                </div>
                <br /><br />
                <Footer />
            </div>
        </div>

    )
}
export default Getproducts