import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import SignaturePath from "../components/SignaturePath.jsx";

const features = [
  {
    number: "01",
    title: "Clear direction",
    description:
      "Turn business goals into a focused digital strategy and a practical plan.",
  },
  {
    number: "02",
    title: "Purposeful design",
    description:
      "Create intuitive experiences that make your products easier to understand and use.",
  },
  {
    number: "03",
    title: "Built to evolve",
    description:
      "Build responsive, maintainable websites ready to grow with your business.",
  },
];

export default function HomePage() {
  return (
    <div className="container">
      <PageIntro
        eyebrow="Digital, made purposeful"
        title="Move your business forward."
        hero
      >
        <p>
          We bring strategy, design, and technology together to create useful
          digital experiences for ambitious teams.
        </p>
      </PageIntro>
      <section className="feature-grid" aria-label="Our strengths">
        {features.map((feature) => (
          <article className="feature-card tilt-card" data-reveal data-tilt key={feature.number}>
            <span className="feature-number">{feature.number}</span>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
      <div className="page-action">
        <Link className="button magnetic-button" data-magnetic data-ripple to="/about">
          Meet Brightside <span aria-hidden="true">→</span>
        </Link>
      </div>
      <SignaturePath />
    </div>
  );
}
