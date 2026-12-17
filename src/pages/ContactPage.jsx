import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";

export default function ContactPage() {
  return (
    <div className="container narrow-container">
      <PageIntro eyebrow="Contact" title="Have a good idea? Let’s talk." hero>
        <p>
          Tell us what you’re working on, what you want to improve, or where
          you’d like to go next. We’ll help you think through the possibilities.
        </p>
      </PageIntro>
      <section className="contact-grid" aria-label="Project enquiries">
        <article className="note-card contact-card tilt-card" data-reveal data-tilt>
          <span className="feature-number">01</span>
          <h2>Share your starting point</h2>
          <p>
            Tell us about your goal, audience, and timing. A little context
            helps shape a useful first conversation.
          </p>
        </article>
        <article className="note-card contact-card tilt-card" data-reveal data-tilt>
          <span className="feature-number">02</span>
          <h2>Connect with the team</h2>
          <p>
            Add your business email or connect a contact form endpoint here so
            visitors can send your team an enquiry.
          </p>
        </article>
      </section>
      <div className="page-action">
        <Link className="button magnetic-button" data-magnetic data-ripple to="/services">
          View our services <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
