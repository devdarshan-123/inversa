window.HowWeWork = function HowWeWork() {
  const emdash = String.fromCharCode(8212);
  const lines = [
    "Most agencies build what the brief",
    "says. We build what the product needs " + emdash,
    "and we care whether it wins.",
  ];

  const ref = React.useRef(null);

  React.useEffect(function () {
    const el = ref.current;
    if (!el) return;
    const words = Array.prototype.slice.call(el.querySelectorAll(".hww-word"));
    const DIM = 0.14;

    function update() {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Reveal window: begins as the heading rises past 82% of the viewport,
      // completes by the time it reaches 38%.
      const startY = vh * 0.82;
      const endY = vh * 0.38;
      const prog = Math.max(0, Math.min(1, (startY - rect.top) / (startY - endY)));
      const n = words.length;
      // Spread the reveal across the words with a soft feather per word.
      const span = 1 / n;
      for (let i = 0; i < n; i++) {
        let t = (prog - i * span) / (span * 1.8);
        t = Math.max(0, Math.min(1, t));
        words[i].style.opacity = (DIM + (1 - DIM) * t).toFixed(3);
      }
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        update();
        ticking = false;
      });
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return function () {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  let wordIndex = 0;

  return (
    <section className="hww-section">
      <span className="hww-pill">How we work</span>
      <h2 className="hww-heading" ref={ref}>
        {lines.map(function (line, li) {
          const parts = line.split(" ");
          return (
            <React.Fragment key={li}>
              {parts.map(function (w, wi) {
                const el = (
                  <span className="hww-word" key={wi} style={{ opacity: 0.14 }}>
                    {w}
                  </span>
                );
                wordIndex++;
                return (
                  <React.Fragment key={wi}>
                    {el}
                    {wi < parts.length - 1 ? " " : null}
                  </React.Fragment>
                );
              })}
              {li < lines.length - 1 ? <br /> : null}
            </React.Fragment>
          );
        })}
      </h2>
    </section>
  );
};
