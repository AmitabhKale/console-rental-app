
const Header = ({brandName}: {brandName: string}) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand" href="/">
          {brandName}
        </a>
      </div>
    </nav>
  )
}

Header.defaultProps = {
  brandName: "Console Gaming Rental",
}

export default Header
