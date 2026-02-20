import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">ReduxApp</h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>Cart</li>
        <li>Login</li>
      </ul>
    </nav>
  );
}

export default Navbar;