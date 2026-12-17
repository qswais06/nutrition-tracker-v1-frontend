import { Link } from "react-router-dom";


export default function Navbar({brandName}){
    return(
    <nav className="navbar">
      <Link to="/" className="nav-brand">{brandName}</Link>
      <div className="nav-links">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
    );
}