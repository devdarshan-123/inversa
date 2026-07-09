window.App = function App() {
  // Intro animation for the text + logo, matching catalystbehavioral.com:
  // the title reveals line-by-line rising out of a mask, then body + buttons
  // fade up, and the header/logo fades in last.
  React.useEffect(function () {
    // Scale the stage first, then reveal #root (which the HTML keeps hidden) so
    // the un-scaled / fully-visible hero never flashes on refresh.
    if (window.__fitStage) window.__fitStage();
    const rootEl = document.getElementById("root");
    if (rootEl) rootEl.style.opacity = "1";

    function run() {
      const g = window.gsap;
      if (!g) return false;
      const lines = g.utils.toArray("[data-hero-line]");
      const body = document.querySelector("[data-hero-body]");
      const actions = document.querySelector("[data-hero-actions]");
      const header = document.querySelector("[data-hero-header]");
      // lines start hidden below their masks via CSS (translateY 120%)
      if (body) g.set(body, { opacity: 0, y: 30 });
      if (actions) g.set(actions, { opacity: 0, y: 30 });
      if (header) g.set(header, { opacity: 0, y: -14 });
      const tl = g.timeline();
      tl.to(lines, { y: 0, duration: 1.4, ease: "power4.out", stagger: 0.17 }, 0.25);
      if (body) tl.to(body, { opacity: 1, y: 0, duration: 1.25, ease: "power3.out" }, 0.95);
      if (actions) tl.to(actions, { opacity: 1, y: 0, duration: 1.25, ease: "power3.out" }, 1.2);
      if (header) tl.to(header, { opacity: 1, y: 0, duration: 1.0, ease: "power2.out" }, 1.55);
      return true;
    }
    if (run()) return;
    let n = 0;
    const iv = setInterval(function () {
      if (run() || ++n > 50) clearInterval(iv);
    }, 40);
    const t = setTimeout(function () {
      if (!window.gsap) {
        document.querySelectorAll("[data-hero-line]").forEach(function (e) {
          e.style.transform = "none";
        });
        ["[data-hero-body]", "[data-hero-actions]", "[data-hero-header]"].forEach(function (s) {
          const e = document.querySelector(s);
          if (e) e.style.opacity = "1";
        });
      }
    }, 2200);
    return function () {
      clearInterval(iv);
      clearTimeout(t);
    };
  }, []);

  const titleLines = ["Engineering for", "systems that cannot", "afford to fail"];

  return (
    <React.Fragment>
    <main className="fallback-page bg-[#f8f8f8] text-[#050505]">
      <div id="stage">
        <window.Header />

        <section className="absolute left-[60px] top-[323px] w-[705px] max-[900px]:relative max-[900px]:left-auto max-[900px]:top-auto max-[900px]:mt-[150px] max-[900px]:w-full">
          <h1 className="m-0 font-display text-[79px] font-normal not-italic leading-[0.95] tracking-[-0.005em] text-black max-[900px]:text-[clamp(52px,10vw,79px)]">
            {titleLines.map(function (ln, i) {
              return (
                <span
                  key={i}
                  className="block overflow-hidden"
                  style={{ paddingBottom: "0.14em", marginBottom: "-0.14em" }}
                >
                  <span data-hero-line className="block">
                    {ln}
                  </span>
                </span>
              );
            })}
          </h1>

          <p
            data-hero-body
            className="mt-[13px] w-[700px] font-body text-[18px] font-normal not-italic leading-[33px] tracking-[0] text-[#4D4D4D] max-[900px]:w-full"
            style={{ opacity: 0 }}
          >
            That standard only comes from ownership. Inversa is a product company that
            builds for you {String.fromCharCode(8212)} embedded, software, and AI, with no
            fixed stack and no hand-off mentality. Our team sits inside yours, thinks about
            the product, and ships what it actually demands.
          </p>

          <div data-hero-actions style={{ opacity: 0 }}>
            <window.Actions />
          </div>
        </section>

        <window.ArtConstellation />
      </div>
    </main>

    <window.StatsSection />
    <window.HowWeWork />
    <window.OneTeam />
    </React.Fragment>
  );
};
