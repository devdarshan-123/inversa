if (window.ReactDOM && window.App && window.__tailwindLoaded) {
  ReactDOM.createRoot(document.getElementById("root")).render(<window.App />);

  // Scale the freshly-rendered #stage to fit the viewport. __fitStage is
  // defined in index.html; call it now and again after fonts settle so the
  // scale accounts for the final laid-out size.
  if (window.__fitStage) {
    window.__fitStage();
    requestAnimationFrame(window.__fitStage);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(window.__fitStage);
    }
  }
}
