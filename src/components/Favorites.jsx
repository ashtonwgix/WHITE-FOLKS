import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getFavoriteKeys,
  productKey,
  setFavoriteKeys,
} from "../utils/favoritesStorage";

const IMAGE_BASE = "https://ashtonhiggs.alwaysdata.net/static/images/";

const Favorites = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);
    if (!u) return;

    const load = async () => {
      setLoading("Please wait...");
      try {
        const response = await axios.get(
          "https://ashtonhiggs.alwaysdata.net/api/getproducts"
        );
        setProducts(Array.isArray(response.data) ? response.data : []);
        setLoading("");
      } catch (e) {
        setError(e.message || "Failed to load");
        setLoading("");
      }
    };
    load();
  }, []);

  const removeOne = (product) => {
    if (!user) return;
    const keys = getFavoriteKeys(user);
    keys.delete(productKey(product));
    setFavoriteKeys(user, keys);
    setProducts((prev) => [...prev]);
  };

  if (!user) {
    return (
      <div className="favorites-container">
      <div className="container py-4">
        <h1 className="text-danger text-center">Wish list</h1>
        <p className="text-center">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/signin")}
          >
            Sign in
          </button>{" "}
          to save and view favorites.
        </p>
      </div>
      </div>
    );
  }

  const keySet = getFavoriteKeys(user);
  const saved = products.filter((p) => keySet.has(productKey(p)));

  return (
    <div className="favorites-container">
      <div className="row">
        <h1 className="text-danger text-center">My wish list</h1>
        <h2 className="text-warning text-center">{loading}</h2>
        <h2 className="text-danger text-center">{error}</h2>

        {saved.length === 0 && !loading && (
          <p className="text-center text-muted">
            No favorites yet. Add pieces from the{" "}
            <button
              type="button"
              className="btn btn-link p-0 align-baseline"
              onClick={() => navigate("/")}
            >
              gallery
            </button>
            .
          </p>
        )}

        {saved.map((singleproduct) => (
          <div className="col-md-3 mb-4" key={productKey(singleproduct)}>
            <div className="card shadow h-100">
              <img
                src={IMAGE_BASE + singleproduct.product_photo}
                alt=""
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h3 className="text-success">{singleproduct.product_name}</h3>
                <p className="text-black">{singleproduct.product_description}</p>
                <b className="text-danger">ksh{singleproduct.product_cost}</b>
                <br />
                <button
                  type="button"
                  className="btn btn-outline-success mt-2"
                  onClick={() =>
                    navigate("/makepayment", { state: { singleproduct } })
                  }
                >
                  Purchase now
                </button>
                <button
                  type="button"
                  className="btn btn-outline-danger mt-2 ms-1"
                  onClick={() => removeOne(singleproduct)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
