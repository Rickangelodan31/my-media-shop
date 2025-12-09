import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Navbar() {
  const cartCount = useCart((s: { items: string | any[]; }) => s.items.length);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        <Link className="navbar-brand" to="/">MediaShop</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/ask">Ask Question</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/cart">Cart ({cartCount})</Link>
            </li>

            <li className="nav-item">
              <Link className="btn btn-primary ms-2" to="/signin">Sign In</Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}
