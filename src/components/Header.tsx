import { Link } from "react-router-dom"

const Header = ({brandName}: {brandName: string}) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-3">
      <div className="container">
        <a className="navbar-brand" href="/">
          {brandName}
        </a>

        <ul className="navbar-nav ml-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/users">
              Users
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/admin">
              Admin
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

Header.defaultProps = {
  brandName: "Console Gaming Rental",
}

export default Header
