// Diagonal up-right arrow (used by "See the work")
window.ArrowIcon = function ArrowIcon() {
  return (
    <svg
      className="relative z-10 h-[13px] w-[13px] flex-none transition-transform duration-200 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.1 9.9 9.9 3.1M9.9 3.1H4.8M9.9 3.1V8.2"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

// Straight right arrow (used by "Start a Project")
window.RightArrow = function RightArrow() {
  return (
    <svg
      className="relative z-10 h-[13px] w-[15px] flex-none transition-transform duration-200 ease-out group-hover:translate-x-[2px]"
      width="15"
      height="13"
      viewBox="0 0 15 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1.5 6.5H12.5M8 2.2 12.5 6.5 8 10.8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
