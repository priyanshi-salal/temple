import { Link } from "react-router-dom";  

function Header() {
  return (
    <div className="header">

      <h1>Famous Temples of Almora</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/about">About</Link>
      </nav>

    </div>
  )
}

export default Header;