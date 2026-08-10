import { Route, Routes } from "react-router-dom"
import "bootstrap/dist/css/bootstrap.min.css"
import Header from './components/Header'
import ProductList from "./pages/ProductList"
import UserList from "./pages/UserList"
import Admin from "./pages/Admin"
import Footer from "./components/Footer"
import { useState } from "react"
import RentalInfo from "./pages/RentalInfo"
import UserAddress from "./pages/UserAddress"

const App = () => {
  const brandName = "Console Rental"
  const [brand, setBrand] = useState(brandName)

  return (
    <div>
      <Header brandName={brand} />
      <div className="app">
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/:id" element={<RentalInfo />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/address" element={<UserAddress />} />
        <Route path="/admin" element={<Admin brand={brand} setBrand={setBrand} />} />
      </Routes>
      </div>
      <Footer brandName={brand} />
    </div>
  )
}

export default App
