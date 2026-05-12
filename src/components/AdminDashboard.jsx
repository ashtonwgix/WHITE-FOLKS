import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { canUseAdminDashboard } from "../utils/adminAuth";

const IMAGE_BASE = "https://ashtonhiggs.alwaysdata.net/static/images/";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "null")
  );
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!canUseAdminDashboard(user)) {
      navigate("/signin", { replace: true });
      return;
    }

    const load = async () => {
      setLoading("Loading catalog…");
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
  }, [user, navigate]);

  if (!canUseAdminDashboard(user)) {
    return null;
  }

  const totalValue = products.reduce(
    (sum, p) => sum + (Number(p.product_cost) || 0),
    0
  );

  return (
    <div className="admin-dashboard container py-3">
      <h1 className="text-danger text-center mb-4">Admin dashboard</h1>
      <p className="text-center text-muted small mb-4">
        Signed in as {user.name || user.email || user.username || "user"}
      </p>

      <h2 className="text-warning text-center">{loading}</h2>
      <h2 className="text-danger text-center">{error}</h2>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow border-0 bg-light h-100">
            <div className="card-body text-center">
              <h5 className="card-title text-secondary">Art pieces listed</h5>
              <p className="display-6 text-success">{products.length}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow border-0 bg-light h-100">
            <div className="card-body text-center">
              <h5 className="card-title text-secondary">Total list value (KES)</h5>
              <p className="display-6 text-warning">{totalValue.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow border-0 bg-light h-100">
            <div className="card-body text-center d-flex flex-column justify-content-center">
              <h5 className="card-title text-secondary">Quick actions</h5>
              <Link to="/addproducts" className="btn btn-primary mt-2">
                Add product
              </Link>
              <Link to="/" className="btn btn-outline-secondary mt-2">
                View storefront
              </Link>
            </div>
          </div>
        </div>
      </div>

      <h2 className="h4 text-success mb-3">Catalog overview</h2>
      <div className="table-responsive shadow rounded bg-white">
        <table className="table table-sm table-striped mb-0">
          <thead className="table-dark">
            <tr>
              <th scope="col">Photo</th>
              <th scope="col">Name</th>
              <th scope="col">Cost (KES)</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.product_id ?? p.id ?? `${p.product_name}-${p.product_photo}`}>
                <td>
                  <img
                    src={IMAGE_BASE + p.product_photo}
                    alt=""
                    style={{ width: 56, height: 56, objectFit: "cover" }}
                  />
                </td>
                <td>{p.product_name}</td>
                <td>{p.product_cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
