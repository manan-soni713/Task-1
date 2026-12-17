export default function PageIntro({ eyebrow, title, children, hero = false }) {
  const words = hero ? title.split(/\s+/) : [];

  return (
    <section
      className={hero ? "page-intro brand-hero" : "page-intro"}
      data-pointer-glow={hero ? "" : undefined}
      data-reveal={hero ? undefined : ""}
    >
      {hero && (
        <div className="hero-sunrise" aria-hidden="true">
          <span className="hero-sunrise-core" />
          <span className="hero-sunrise-orbit" />
          <span className="hero-sunrise-glint" />
        </div>
      )}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 aria-label={hero ? title : undefined}>
        {hero
          ? words.map((word, index) => (
              <span
                aria-hidden="true"
                className="hero-word"
                key={`${word}-${index}`}
                style={{ "--word-order": index }}
              >
                {word}
              </span>
            ))
          : title}
      </h1>
      {children && <div className="intro-copy">{children}</div>}
    </section>
  );
}
