
type FooterPropsType = {
    brandName: string
}

const Footer = ({ brandName }: FooterPropsType) => {
  return (
    <div className="footer">
      <footer className="bg-light text-primary text-center py-3">
        <p>&copy; 2026 {brandName}. All rights reserved.</p>
      </footer>
    </div>
  )
}

Footer.defaultProps = {
  brandName: "Console Gaming Rental",
}

export default Footer
