window.Actions = function Actions() {
  // 0.6px linear-gradient border (#000000 -> #E5E5E5) using the double
  // background-image + background-clip technique so corners stay sharp.
  const gradientBorder = {
    border: "0.6px solid transparent",
    background:
      "linear-gradient(#f8f8f8, #f8f8f8) padding-box, linear-gradient(90deg, #000000 0%, #E5E5E5 100%) border-box",
  };

  return (
    <div
      className="mt-[34px] flex items-center gap-[24px] max-[900px]:mt-[30px]"
      aria-label="Primary actions"
    >
      <a
        href="#"
        style={gradientBorder}
        className="group inline-flex items-center justify-center gap-[10px] whitespace-nowrap px-[27px] py-[10px] font-body text-[15px] font-normal leading-none text-[#000] outline-none transition-[filter] duration-200 ease-out hover:brightness-[0.96] focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f8f8]"
      >
        <span>Start a Project</span>
        <window.RightArrow />
      </a>

      <a
        href="#"
        className="group relative inline-flex items-center gap-[8px] whitespace-nowrap font-body text-[14px] font-normal leading-normal text-[#000] outline-none after:absolute after:inset-x-0 after:bottom-[-2px] after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f8f8]"
      >
        <span>See the work</span>
        <window.ArrowIcon />
      </a>
    </div>
  );
};
