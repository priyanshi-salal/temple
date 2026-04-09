import { Link } from "react-router-dom"

function Sidebar() {
  return (
    <div className="sidebar">

      <h3>Almora Temples</h3>

      <ul>

        <li><Link to="/">Home</Link></li>

        <li><Link to="/jageshwar">Jageshwar Temple</Link></li>

        <li><Link to="/chitai">Chitai Golu Devta</Link></li>

        <li><Link to="/kasardevi">Kasar Devi Temple</Link></li>

        <li><Link to="/nandadevi">Nanda Devi Temple</Link></li>

        <li><Link to="/banardevi">Vindhyavasini Banari Devi Temple</Link></li>

        <li><Link to="/dolashram">Dol Ashram</Link></li>

        <li><Link to="/katarmalsuntemple">Katarmal Sun Temple</Link></li>

      </ul>

    </div>
  )
}

export default Sidebar