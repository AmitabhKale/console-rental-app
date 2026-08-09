import { useState, type FormEvent } from "react";

type AdminProps = {
  brand: string;
  setBrand: (brand: string) => void;
};

const Admin = ({ brand, setBrand }: AdminProps) => {
  const [brandName, setBrandName] = useState(brand);
  const [showOffers, setShowOffers] = useState(false);

  function updateBrand(e: FormEvent) {
    e.preventDefault();
    setBrand(brandName);
  }

  return (
    <div className="container">
      <h3>Admin Panel</h3>
      <p>
        Welcome to the admin panel. Here you can manage users and products and
        overall App
      </p>

      <div className="row">
        <div className="col">
          <div className="card mt-4" style={{ maxWidth: "480px" }}>
            <div className="card-body">
              <h5 className="card-title">Manage Brandname</h5>
              <form onSubmit={updateBrand}>
                <div className="form-group">
                  <label htmlFor="brandName">Brand Name</label>
                  <input
                    type="text"
                    className="form-control mt-4"
                    id="brandName"
                    placeholder="Enter brand name"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary mt-3">
                  Update Brand Name
                </button>
              </form>
            </div>
          </div>
          </div>
          <div className="col">
            <div
              className="card"
              style={{ maxWidth: "480px", marginTop: "20px" }}
            >
              <div className="card-body">
                <h5 className="card-title mb-3">Manage Offer</h5>
                <button
                  onClick={() => setShowOffers(!showOffers)}
                  className={
                    showOffers
                      ? "btn btn-outline-success"
                      : "btn btn-outline-danger"
                  }
                >
                  {showOffers ? "ON" : "OFF"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Admin;
