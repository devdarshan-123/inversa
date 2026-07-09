window.App = function App() {
  return (
    <main className="fallback-page bg-[#f8f8f8] text-[#050505]">
      {/* #stage is a fixed 1920x950 artboard that is scaled to fit the
          viewport (see fitStage in main.jsx / index.html) so the whole hero
          is always fully visible with no scrolling. On mobile the #stage CSS
          switches to a normal, flowing, scrollable column. */}
      <div id="stage">
        <window.Header />

        <section className="absolute left-[60px] top-[323px] w-[705px] max-[900px]:relative max-[900px]:left-auto max-[900px]:top-auto max-[900px]:mt-[150px] max-[900px]:w-full">
          <h1 className="m-0 font-display text-[79px] font-normal not-italic leading-[0.95] tracking-[-0.005em] text-black max-[900px]:text-[clamp(52px,10vw,79px)]">
            Engineering for
            <br />
            systems that cannot
            <br />
            afford to fail
          </h1>

          <p className="mt-[13px] w-[700px] font-body text-[18px] font-normal not-italic leading-[33px] tracking-[0] text-[#4D4D4D] max-[900px]:w-full">
            That standard only comes from ownership. Inversa is a product company that
            builds for you {String.fromCharCode(8212)} embedded, software, and AI, with no
            fixed stack and no hand-off mentality. Our team sits inside yours, thinks about
            the product, and ships what it actually demands.
          </p>

          <window.Actions />
        </section>

        <window.ArtConstellation />
      </div>
    </main>
  );
};
