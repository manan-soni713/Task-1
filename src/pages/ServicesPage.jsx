import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";

const services = [
  {
    title: "Web design",
    description:
      "Plan clear, accessible page layouts that make important content easy to find.",
  },
  {
    title: "React development",
    description:
      "Build reusable interface components and route-based experiences for the web.",
  },
  {
    title: "Responsive styling",
    description:
      "Make the experience adapt smoothly across mobile, tablet, and desktop screens.",
  },
];

export default function ServicesPage() {
  return (
    <div className="container">
      <PageIntro
        eyebrow="What we do"
        title="Digital services, built around your goals."
        hero
      >
        <p>
          From early direction to a polished launch, we help turn business
          challenges into clear, engaging digital experiences.
        </p>
      </PageIntro>
      <section className="feature-grid" aria-label="Services">
        {services.map((service, index) => (
          <article className="feature-card tilt-card" data-reveal data-tilt key={service.title}>
            <span className="feature-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </article>
        ))}
      </section>
      <div className="page-action">
        <Link className="button magnetic-button" data-magnetic data-ripple to="/contact">
          Start a conversation <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
