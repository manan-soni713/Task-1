import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";

const principles = [
  {
    number: "01",
    title: "Listen closely",
    description:
      "Understand the people, goals, and constraints behind every project.",
  },
  {
    number: "02",
    title: "Find the focus",
    description:
      "Turn complex challenges into clear priorities and useful experiences.",
  },
  {
    number: "03",
    title: "Build with care",
    description:
      "Bring design and engineering together for thoughtful, adaptable results.",
  },
];

export default function AboutPage() {
  return (
    <div className="container">
      <PageIntro
        eyebrow="About Brightside"
        title="Good work starts with understanding."
        hero
      >
        <p>
          We partner with teams to make complex ideas clear, useful, and ready
          for the people who rely on them. Every engagement begins with your
          goals and ends with a considered digital experience.
        </p>
      </PageIntro>
      <section className="feature-grid" aria-label="Our approach">
        {principles.map((principle) => (
          <article
            className="feature-card tilt-card"
            data-reveal
            data-tilt
            key={principle.number}
          >
            <span className="feature-number">{principle.number}</span>
            <h2>{principle.title}</h2>
            <p>{principle.description}</p>
          </article>
        ))}
      </section>
      <div className="page-action">
        <Link className="button magnetic-button" data-magnetic data-ripple to="/services">
          Explore our services <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
