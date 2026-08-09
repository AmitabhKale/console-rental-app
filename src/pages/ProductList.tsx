import { Link } from "react-router-dom";
import products from "../data/console.json"


const ProductList = () => {
    const productList = products.map((product) => (
        <div key={product.id} className="col-md-4 mb-4">
            <div className="card h-100">
                <div className="card-body">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">{product.description}</p>
                    <p className="card-text">Controllers: {product.controllers}</p>
                    <p className="card-text">Price per day: Rs. {product.pricePerDay}</p>
                    <Link to="/1">
                    <button className="btn btn-warning">Rent Now</button>
                    </Link>
                </div>
            </div>
        </div>
    ));

  return (
    <div className="container mt-4">
      <div className="row">
        {productList}
      </div>
    </div>
  )
}

export default ProductList
