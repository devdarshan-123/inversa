window.StatsSection = function StatsSection() {
  const stats = [
    { num: "40+", label: "Engagements Delivered" },
    { num: "09", label: "Domains of Practice" },
    { num: "22", label: "Institutions Served" },
    { num: "8", label: "Years in Practice" },
  ];

  const sectionRef = React.useRef(null);

  React.useEffect(function () {
    const el = sectionRef.current;
    if (!el) return;

    const nums = Array.prototype.slice.call(el.querySelectorAll(".stat-number"));

    function parse(s) {
      const m = s.match(/^(\D*)(\d+)(\D*)$/);
      const prefix = m ? m[1] : "";
      const digits = m ? m[2] : s;
      const suffix = m ? m[3] : "";
      return { prefix: prefix, target: parseInt(digits, 10), pad: digits.length, suffix: suffix };
    }

    const infos = nums.map(function (n) {
      return parse(n.getAttribute("data-value") || n.textContent);
    });

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function finalText(info) {
      return info.prefix + String(info.target).padStart(info.pad, "0") + info.suffix;
    }

    let started = false;
    function run() {
      if (started) return;
      started = true;
      const dur = 1700;
      const scramble = 350;
      const start = performance.now();

      function frame(now) {
        const t = now - start;
        for (let i = 0; i < nums.length; i++) {
          const info = infos[i];
          if (t < scramble) {
            let r = "";
            for (let k = 0; k < info.pad; k++) r += Math.floor(Math.random() * 10);
            nums[i].textContent = info.prefix + r + info.suffix;
          } else {
            const p = Math.min(1, (t - scramble) / (dur - scramble));
            const val = Math.round(easeOutExpo(p) * info.target);
            nums[i].textContent = info.prefix + String(val).padStart(info.pad, "0") + info.suffix;
          }
        }
        if (t < dur) {
          requestAnimationFrame(frame);
        } else {
          for (let i = 0; i < nums.length; i++) nums[i].textContent = finalText(infos[i]);
        }
      }
      requestAnimationFrame(frame);
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              run();
              io.disconnect();
            }
          });
        },
        { threshold: 0.4 }
      );
      io.observe(el);
      return function () {
        io.disconnect();
      };
    }
    run();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stats-inner">
        {stats.map(function (s, i) {
          return (
            <div className="stat" key={i}>
              <div className="stat-number" data-value={s.num}>
                {s.num}
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
