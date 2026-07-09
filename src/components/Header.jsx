window.Header = function Header() {
  return (
    <header data-hero-header style={{ opacity: 0 }} className="absolute left-[60px] top-[40px] z-30 flex w-[346px] items-center rounded-[11px] bg-white px-[13px] py-[11px] shadow-[0_1px_3px_rgba(0,0,0,0.05)] max-[900px]:relative max-[900px]:left-auto max-[900px]:top-auto max-[900px]:w-[min(346px,100%)]">
      <a
        href="#"
        className="mr-auto flex items-center rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        aria-label="Inversa Technosoft"
      >
        <img
          src="./public/assets/Layer_1 (5).png"
          alt="Inversa Technosoft"
          className="block h-auto w-[150px]"
        />
      </a>

      <span className="mx-[18px] h-[40px] w-px bg-[#E5E5E5]" aria-hidden="true" />

      <button
        className="flex h-full cursor-pointer items-center gap-[10px] rounded-[4px] border-0 bg-transparent p-0 text-[#000] outline-none transition-opacity duration-200 hover:opacity-70 focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        type="button"
        aria-label="Open menu"
      >
        <img src="./public/assets/image 4.png" alt="" className="h-[22px] w-[22px] object-contain" />
        <span className="font-display text-[30px] font-normal leading-none tracking-[0]">Menu</span>
      </button>
    </header>
  );
};
