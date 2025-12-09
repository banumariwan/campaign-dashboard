import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Dashboard</Link> |
      <Link to="/campaigns">Campaigns</Link> |
      <Link to="/create-campaign">Add Campaign</Link>
    </nav>
  );
}

export default Navbar;
