import "bootstrap/dist/css/bootstrap.min.css"
import Header from './components/Header'
import ProductList from "./components/ProductList"
import UserList from "./components/UserList"

const App = () => {
  return (
    <div>
      <Header brandName="Console Rental" />
      <ProductList />

      <UserList />
    </div>
  )
}

export default App
