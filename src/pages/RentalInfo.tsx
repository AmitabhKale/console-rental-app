import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

const RentalInfo = () => {
  const consoleData = {
    consoleName: "PlayStation 5",
    variant: "1TB",
    defaultAccessories: [
      { name: "HDMI Cable", quantity: 1 },
      { name: "Power Cable", quantity: 1 },
    ],
    rentalPrice: 1000,
    controllers: 2,
    extraControllerPrice: 100,
  };

  const [consoleDetails, setConsoleDetails] = useState(consoleData);
  const [controllers, setControllers] = useState(consoleData.controllers);

  const [rentalStartDate, setRentalStartDate] = useState("");
  const [rentalEndDate, setRentalEndDate] = useState("");

  const [totalPrice, setTotalPrice] = useState(0);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const startDate = rentalStartDate.split("-")[2];
    const endDate = rentalEndDate.split("-")[2];

    let totalControllerPrice = 0;

    const diff = +endDate - +startDate;

    if (controllers - consoleData.controllers > 0) {
      const extras = controllers - 2;
      let subTotal = extras * diff;
      totalControllerPrice = subTotal * consoleData.extraControllerPrice;
    }

    const consoleRent = diff * consoleData.rentalPrice;

    const latestTotal = consoleRent + totalControllerPrice;

    setTotalPrice(latestTotal);
  }

  // const defaultAccessories = "Controller, HDMI Cable, Power Cable"
  return (
    <div className="container">
      <div className="row">
        <div className="col-8">
          <div className="border p-3 mb-3 border-secondary rounded">
            <h5>Rental Booking</h5>

            <form onSubmit={handleSubmit} className="mx-4">
              <div className="mb-3">
                <label className="form-label" htmlFor="">
                  Selected Product
                </label>
                <input
                  className="form-control"
                  type="text"
                  value={consoleDetails.consoleName + ": " + consoleDetails.variant}
                  disabled
                />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="">
                  Default Accessories
                </label>
                <ul className="list-group" style={{ width: "480px" }}>
                  <li className="list-group-item">
                    Controller: x{controllers}
                    <div className="float-end">
                      {controllers > 2 && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-warning mx-2"
                          onClick={() => setControllers(controllers - 1)}
                        >
                          Remove
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        disabled={controllers >= 4}
                        onClick={() => setControllers(controllers + 1)}
                      >
                        Add Controller
                      </button>
                    </div>
                    <br />
                    <span className="text-info">
                      1 Extra controller ₹100/day
                    </span>
                  </li>
                  <li className="list-group-item">
                    HDMI Cable: x
                    {
                      consoleDetails.defaultAccessories.find(
                        (item) => item.name === "HDMI Cable",
                      )?.quantity
                    }
                  </li>
                  <li className="list-group-item">
                    Power Cable: x
                    {
                      consoleDetails.defaultAccessories.find(
                        (item) => item.name === "Power Cable",
                      )?.quantity
                    }
                  </li>
                  <li className="list-group-item">
                    <button className="btn btn-sm btn-primary" disabled={true}>
                      Add More Accessories
                    </button>
                  </li>
                </ul>
              </div>
              <hr />
              <div className="row">
                <h6 className="mb-3">
                  Select Rental Dates & Check Availablity
                </h6>
                <div className="col-6">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="">
                      Rental Start Date
                    </label>
                    <input
                      className="form-control"
                      type="date"
                      value={rentalStartDate}
                      onChange={(e) => setRentalStartDate(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="col-6">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="">
                      Rental End Date
                    </label>
                    <input
                      className="form-control"
                      type="date"
                      value={rentalEndDate}
                      onChange={(e) => setRentalEndDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="my-3">
                  <button type="submit" className="btn btn-dark">
                    Calculate Rent
                  </button>
                </div>
                <h4>Total Price: Rs. {totalPrice}</h4>

                <button type="button" className="btn btn-success mt-3">
                  <Link
                    to="/address"
                    className="text-decoration-none text-white"
                  >
                    Proceed to Address
                  </Link>
                </button>
              </div>
            </form>
          </div>
        </div>
      <div className="col-4">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">Games Included</h5>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">Black Myth: Wukong</li>
              <li className="list-group-item">GTA V</li>
              <li className="list-group-item">FIFA 24</li>
              <li className="list-group-item">Red Dead Redemption 2</li>
              <li className="list-group-item">Last of Us</li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default RentalInfo;
