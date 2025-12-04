import { useContext } from "react";
import { Link } from "react-router-dom";
import { IconShoppingCart } from "@tabler/icons-react";
import GlobalContext from "../context/GlobalContext.jsx";

function Navbar() {
  const { user, cart } = useContext(GlobalContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Men’s Cologne</Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/catalog">Catalog</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>
          </ul>

          <div className="d-flex align-items-center gap-3 text-white">
            <div>ID:{user.id} {user.name}</div>
            <div>
              <IconShoppingCart stroke={2} /> {cart.length}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
