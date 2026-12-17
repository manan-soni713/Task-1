export default function SignaturePath() {
  return (
    <section className="signature-section" data-reveal aria-labelledby="process-title">
      <div className="signature-copy">
        <p className="eyebrow">Our signature process</p>
        <h2 id="process-title">From first thought to finished experience.</h2>
        <p>
          A clear path keeps every decision connected to the result your team
          needs.
        </p>
      </div>
      <div className="process-track">
        <svg
          aria-hidden="true"
          className="process-route"
          preserveAspectRatio="none"
          viewBox="0 0 600 60"
        >
          <path
            className="process-path"
            d="M 24 30 C 120 30 180 30 300 30 S 480 30 576 30"
          />
          <circle className="process-node" cx="24" cy="30" r="7" />
          <circle className="process-node" cx="300" cy="30" r="7" />
          <circle className="process-node" cx="576" cy="30" r="7" />
        </svg>
        <span className="process-spark" aria-hidden="true" />
        <div className="process-labels">
          <span>
            <small>01</small>Strategy
          </span>
          <span>
            <small>02</small>Design
          </span>
          <span>
            <small>03</small>Build
          </span>
        </div>
      </div>
    </section>
  );
}
