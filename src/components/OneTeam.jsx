window.OneTeam = function OneTeam() {
  const emdash = String.fromCharCode(8212);
  const sectionRef = React.useRef(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(function () {
    const el = sectionRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return function () {
      io.disconnect();
    };
  }, []);
  const cards = [
    {
      mode: "MODE A - MAP",
      title: "Consult",
      body:
        "One call per ten-minute chunk produces a tight brief and emits a state capsule: the running memory of who is speaking, what is open, what is decided.",
      tags: ["Ideation", "Architecture", "Tech Strategy"],
    },
    {
      mode: "MODE B - REDUCE",
      title: "Build",
      body:
        "One call per batch of four to six chunks rolls the briefs into a coherent batch narrative - compressing without dropping attribution.",
      tags: ["Ideation", "Architecture", "Tech Strategy"],
    },
    {
      mode: "MODE C - SYNTHESIZE",
      title: "Resource",
      body:
        "Two calls produce the summary and the full eleven-section report: executive summary, key topics, decisions, action items, sentiments, glossary and more.",
      tags: ["Ideation", "Architecture", "Tech Strategy"],
    },
  ];

  return (
    <section className="tm-section" ref={sectionRef} data-inview={inView ? "true" : "false"}>
      <div className="tm-inner">
        <div className="tm-lead">
          <h2 className="tm-title">
            One team,
            <br />
            every model
            <br />
            of working.
          </h2>
          <p className="tm-lead-text">
            From a first conversation about an idea to a full product team
            embedded in yours {emdash} you choose how deep we go.
          </p>
        </div>

        <div className="tm-cards">
          {cards.map(function (c, i) {
            return (
              <div className="tm-card" key={i} style={{ transitionDelay: (inView ? 0.5 + i * 0.14 : 0) + "s" }}>
                <span className="tm-mode">{c.mode}</span>
                <h3 className="tm-card-title">{c.title}</h3>
                <p className="tm-card-body">{c.body}</p>
                <div className="tm-tags">
                  {c.tags.map(function (t, j) {
                    return (
                      <span className="tm-tag" key={j}>
                        {t}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
