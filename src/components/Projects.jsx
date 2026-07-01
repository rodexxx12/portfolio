import { useRef, useState, useEffect, useCallback } from "react";

const AUTO_SCROLL_INTERVAL = 3000; // ms between auto-advances

const projects = [
 {
  name: "Fire Detection System with Geo-Tagging and Alarm Integration",
  desc: "A real-time IoT-based fire monitoring system that detects smoke, heat, flame, and temperature levels using ESP32 sensors. Features live dashboards, geo-tagged emergency alerts, SMS notifications, WebSocket communication, historical analytics, and role-based access for administrators, firefighters, and building owners.",
  tag: "Web App",
  link: "https://fireguard.bccbsis.com/"
},
{
  name: "FAMAS: Farm Management System",
  desc: "A comprehensive farm management platform designed to streamline agricultural operations. Features livestock and crop management, inventory tracking, production monitoring, employee management, financial records, reporting, and role-based access to improve farm productivity and decision-making.",
  tag: "Web App",
  link: ""
},
{
  name: "Student Management System",
  desc: "A comprehensive web-based student management platform that streamlines academic administration through student enrollment, attendance tracking, grade management, class scheduling, course management, announcements, and role-based dashboards for administrators, teachers, and students.",
  tag: "Web App",
  link: ""
},
{
  name: "School Management System",
  desc: "A comprehensive web-based school management platform that streamlines academic and administrative operations through student enrollment, teacher and staff management, class scheduling, attendance tracking, grading, course management, announcements, and role-based dashboards for administrators, teachers, and students.",
  tag: "Web App",
  link: ""
},
{
  name: "SolarSphere",
  desc: "An Android application that provides an interactive guide to the solar system, allowing users to explore detailed information about each planet, including its characteristics, composition, size, distance from the Sun, and other fascinating astronomical facts through an intuitive interface.",
  tag: "Android App",
  link: ""
},
{
  name: "Inventory System",
  desc: "A web-based inventory management system that streamlines stock control through real-time inventory tracking, product and supplier management, purchase and sales records, low-stock alerts, reporting, and role-based dashboards for efficient business operations.",
  tag: "Web App",
  link: ""
},

];

function Projects() {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const rafRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [focusIndex, setFocusIndex] = useState(0);
  const directionRef = useRef(1); // 1 = forward (start->end), -1 = backward (end->start)

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  // Measure each card's distance from track center, drive scale/opacity/blur
  const updateFocus = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const trackRect = el.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let closestDist = Infinity;

    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const r = card.getBoundingClientRect();
      const cardCenter = r.left + r.width / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      const norm = Math.min(dist / (trackRect.width / 2), 1); // 0 = centered, 1 = edge

      const scale = 1 - norm * 0.12; // 1.0 -> 0.88
      const opacity = 1 - norm * 0.55; // 1.0 -> 0.45
      const blur = norm * 1.5; // 0 -> 1.5px

      card.style.transform = `scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.filter = `blur(${blur}px)`;

      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    });

    setFocusIndex(closestIdx);
  }, []);

  const onScroll = useCallback(() => {
    updateArrows();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updateFocus);
  }, [updateArrows, updateFocus]);

  useEffect(() => {
    updateArrows();
    updateFocus();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onScroll, updateArrows, updateFocus]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = cardRefs.current[0];
    const cardWidth = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  };

  // Auto-advance: scrolls start -> end, then reverses end -> start, and repeats
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isPaused || prefersReducedMotion) return;

    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const atStart = el.scrollLeft <= 4;

      if (atEnd) directionRef.current = -1;
      else if (atStart) directionRef.current = 1;

      scrollByCard(directionRef.current);
    }, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(id);
  }, [isPaused]);

  return (
    <section
  id="projects"
  className="w-full px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-28"
>
  <div className="max-w-[1600px] mx-auto">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="text-[11px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-1">
            Selected Work
          </h2>
          <p className="text-3xl md:text-4xl font-black uppercase tracking-tight text-gray-900">
            Projects<span className="text-lime-400">.</span>
          </p>
        </div>
      </div>

      <div
        ref={trackRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
       className="flex gap-8 overflow-x-auto overflow-y-hidden py-10 -my-10 snap-x snap-mandatory scroll-px-8 scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p, i) => (
          <div
            key={p.name}
            ref={(node) => (cardRefs.current[i] = node)}
            data-card
           className="snap-center shrink-0 w-[420px] md:w-[520px] lg:w-[600px] origin-center transition-[transform,opacity,filter] duration-300 ease-out"
          >
            <div className="relative h-full min-h-[480px] bg-gray-950 text-white p-9 flex flex-col overflow-hidden ring-1 ring-black/5">

              <span className="relative text-xs font-bold uppercase tracking-[0.3em] text-lime-400 mb-8">
                {p.tag}
              </span>

              <span className="relative text-[9rem] md:text-[10rem] font-black text-white/10 leading-none mb-5 select-none">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="relative text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight mb-3 leading-[1.05]">
                {p.name}
              </h3>
              <p className="relative text-gray-400 text-base mb-10 flex-1">{p.desc}</p>

              <a
                href={p.link}
                className="relative inline-flex items-center gap-2 text-base font-bold uppercase tracking-wide text-white group/link w-fit"
              >
                <span className="border-b-2 border-lime-400 pb-0.5 group-hover/link:border-white transition-colors">
                  View Project
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}

export default Projects;
