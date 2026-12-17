import { NavLink } from "react-router-dom";

const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <NavLink className="brand" to="/" aria-label="Brightside home">
          <span className="brand-mark" aria-hidden="true">
            B
          </span>
          <span>Brightside</span>
        </NavLink>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
