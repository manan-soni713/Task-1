import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container not-found">
      <p className="eyebrow">404 · Page not found</p>
      <h1>This page wandered off.</h1>
      <p>The address may be outdated, or the page may have moved.</p>
      <Link className="button magnetic-button" data-magnetic data-ripple to="/">
        Back to home
      </Link>
    </div>
  );
}
