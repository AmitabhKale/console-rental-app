
const OrderSummary = () => {
  return (
    <div className="container my-5">
      <form action="">
        <div className="mb-3">
            <h4>Total Price: Rs. 1000</h4>
        </div>

        <div className="mb-3">
            <label htmlFor="name" className="form-label">
                Select Payment Method
            </label>
            <select name="" id="" className="form-select">
                <option value="">UPI</option>
                <option value="">Credit Card</option>
                <option value="">Debit Card</option>
            </select>
        </div>

        <div className="mb-3">
            <button type="submit" className="btn btn-dark">
                Proceed to Payment
            </button>
        </div>
      </form>
    </div>
  )
}

export default OrderSummary
