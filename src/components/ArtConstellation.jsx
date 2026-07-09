// The constellation art, sliced from Group 33 (1).png into a static "lines"
// base layer + 14 element sprites (phones / nodes / squares). The sprites are
// revealed with a GSAP staggered fade-up (opacity 0->1 + translateY, power3.out)
// on mount — the same technique used on catalystbehavioral.com.
window.ART_NAT = { w: 2038, h: 2703 };
window.ART_SPRITES = [
  { f: "s0.png", x: 319, y: 0, w: 204, h: 491 },
  { f: "s1.png", x: 1591, y: 358, w: 208, h: 488 },
  { f: "s2.png", x: 822, y: 543, w: 208, h: 248 },
  { f: "s3.png", x: 0, y: 695, w: 149, h: 151 },
  { f: "s4.png", x: 1296, y: 937, w: 200, h: 203 },
  { f: "s5.png", x: 168, y: 970, w: 199, h: 195 },
  { f: "s6.png", x: 1833, y: 1100, w: 204, h: 491 },
  { f: "s7.png", x: 962, y: 1330, w: 208, h: 489 },
  { f: "s8.png", x: 290, y: 1346, w: 204, h: 489 },
  { f: "s9.png", x: 1652, y: 1803, w: 220, h: 261 },
  { f: "s10.png", x: 84, y: 2044, w: 203, h: 248 },
  { f: "s11.png", x: 525, y: 2080, w: 199, h: 199 },
  { f: "s12.png", x: 962, y: 2293, w: 204, h: 250 },
  { f: "s13.png", x: 1595, y: 2552, w: 149, h: 151 },
];

window.ArtConstellation = function ArtConstellation() {
  const ref = React.useRef(null);
  const NAT = window.ART_NAT;

  React.useEffect(function () {
    const root = ref.current;
    if (!root) return;
    const base = root.querySelector("[data-base]");
    const sprites = root.querySelectorAll("[data-sprite]");

    function reveal() {
      const gsap = window.gsap;
      if (!gsap) return false;
      // Match catalystbehavioral.com: each element emerges large from near the
      // centre of the cluster, then scales down + drifts + fades into its final
      // place, staggered (power3.out). The connector lines fade in first.
      const NAT = window.ART_NAT;
      const CW = 610, CH = (610 * NAT.h) / NAT.w; // container local size (px)
      const cy = CH / 2;
      // Each element blows up to a large "featured" size (~TARGET px wide) near
      // the centre of the screen, then shrinks + drifts into its slot.
      const TARGET = 380;        // peak on-screen width of each element (px)
      const EM_X = -0.42 * CW;   // emergence point drifts toward screen centre
      const PULL = 0.8;          // how strongly it starts pulled to that point
      gsap.set(base, { opacity: 0 });
      sprites.forEach(function (el, i) {
        const s = window.ART_SPRITES[i];
        const scx = ((s.x + s.w / 2) / NAT.w) * CW;
        const scy = ((s.y + s.h / 2) / NAT.h) * CH;
        const finalW = (s.w / NAT.w) * CW;
        gsap.set(el, {
          opacity: 0,
          scale: Math.min(10, TARGET / finalW),
          x: (EM_X - scx) * PULL,
          y: (cy - scy) * PULL,
          transformOrigin: "50% 50%",
        });
      });
      const tl = gsap.timeline();
      tl.to(base, { opacity: 1, duration: 0.5, ease: "power2.out" })
        .to(
          sprites,
          {
            opacity: 1,
            scale: 1,
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: { each: 0.12, from: "start" },
          },
          0.1
        );
      return true;
    }

    if (reveal()) return;
    // GSAP not ready yet — poll briefly, then fall back to a plain show.
    let n = 0;
    const iv = setInterval(function () {
      if (reveal() || ++n > 50) clearInterval(iv);
    }, 40);
    const t = setTimeout(function () {
      if (!window.gsap) {
        base.style.opacity = "1";
        sprites.forEach(function (s) {
          s.style.opacity = "1";
        });
      }
    }, 2200);
    return function () {
      clearInterval(iv);
      clearTimeout(t);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute right-[48px] top-[95px] z-10 w-[610px] select-none max-[900px]:hidden"
      aria-hidden="true"
    >
      <img
        data-base
        src="./public/assets/art/base.png"
        alt=""
        className="block h-auto w-full"
        style={{ opacity: 0 }}
        fetchPriority="high"
      />
      {window.ART_SPRITES.map(function (s, i) {
        return (
          <img
            key={i}
            data-sprite
            src={"./public/assets/art/" + s.f}
            alt=""
            className="absolute block"
            style={{
              left: (s.x / NAT.w) * 100 + "%",
              top: (s.y / NAT.h) * 100 + "%",
              width: (s.w / NAT.w) * 100 + "%",
              opacity: 0,
              willChange: "transform, opacity",
            }}
          />
        );
      })}
    </div>
  );
};
