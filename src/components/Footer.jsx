import { Link } from "react-router-dom";

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">
              B
            </span>
            <span>Brightside</span>
          </Link>
          <p>Thoughtful digital experiences, built to grow.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <h2>Explore</h2>
          {footerLinks.map(({ to, label }) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="footer-contact">
          <h2>Get in touch</h2>
          <Link to="/contact">Tell us about your project</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-content">
          <span>© {new Date().getFullYear()} Brightside</span>
          <span>Strategy, design &amp; technology</span>
        </div>
      </div>
    </footer>
  );
}
