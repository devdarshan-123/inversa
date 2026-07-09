window.Header = function Header() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(function () {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return function () {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const links = [
    { label: "Services", href: "#" },
    { label: "Work", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
  ];

  return (
    <header
      data-hero-header
      style={{ opacity: 0 }}
      className="hdr absolute left-[60px] top-[40px] z-30 flex w-auto items-center rounded-[11px] bg-white px-[13px] py-[11px] shadow-[0_1px_3px_rgba(0,0,0,0.05)] max-[900px]:relative max-[900px]:left-auto max-[900px]:top-auto"
    >
      <a
        href="#"
        className="mr-[2px] flex items-center rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        aria-label="Inversa Technosoft"
      >
        <img
          src="./public/assets/Layer_1 (5).png"
          alt="Inversa Technosoft"
          className="block h-auto w-[150px]"
        />
      </a>

      <span className="mx-[18px] h-[40px] w-px bg-[#E5E5E5]" aria-hidden="true" />

      <nav className="hdr-nav" data-open={open ? "true" : "false"} aria-hidden={!open}>
        {links.map(function (l, i) {
          return (
            <a
              key={i}
              href={l.href}
              className="hdr-link"
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: (open ? 0.16 + i * 0.06 : 0) + "s" }}
            >
              {l.label}
            </a>
          );
        })}
      </nav>

      <button
        className="hdr-toggle"
        data-open={open ? "true" : "false"}
        type="button"
        onClick={function () {
          setOpen(function (o) {
            return !o;
          });
        }}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <span className="hdr-icon" data-open={open ? "true" : "false"}>
          <span className="hdr-icon-grid" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <circle cx="4" cy="4" r="1.5" />
              <circle cx="10" cy="4" r="1.5" />
              <circle cx="16" cy="4" r="1.5" />
              <circle cx="4" cy="10" r="1.5" />
              <circle cx="10" cy="10" r="1.5" />
              <circle cx="16" cy="10" r="1.5" />
              <circle cx="4" cy="16" r="1.5" />
              <circle cx="10" cy="16" r="1.5" />
              <circle cx="16" cy="16" r="1.5" />
            </svg>
          </span>
          <span className="hdr-icon-x" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <line x1="4" y1="4" x2="16" y2="16" />
              <line x1="16" y1="4" x2="4" y2="16" />
            </svg>
          </span>
        </span>
        <span className="hdr-toggle-label">{open ? "Close Menu" : "Menu"}</span>
      </button>
    </header>
  );
};
