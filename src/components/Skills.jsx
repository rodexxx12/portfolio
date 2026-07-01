import { useEffect, useRef, useState } from "react";

const skills = [
  { name: "JavaScript", value: 85 },
  { name: "React", value: 80 },
  { name: "CSS", value: 85 },
  { name: "Tailwind", value: 80 },
  { name: "Bootstrap", value: 78 },
  { name: "Git", value: 75 },
  { name: "Java", value: 90 },
  { name: "PHP", value: 80 },
  { name: "Python", value: 80 },
  { name: "SQL", value: 78 },
  { name: "Node.js", value: 82 },
  { name: "Next.js", value: 85 },
  { name: "FastAPI", value: 78 },
  { name: "IoT", value: 70 },
  { name: "PostgreSQL", value: 78 },
  { name: "MongoDB", value: 80 },
  { name: "Android Java", value: 70 },
];

const CHART_HEIGHT = 260;

function Skills() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="w-full px-6 md:px-12 lg:px-20 xl:px-28 py-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-14">
          <h2 className="text-[11px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-1">
            Capabilities
          </h2>

          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-gray-900">
            Skills<span className="text-lime-400">.</span>
          </h3>
        </div>

        {/* Chart */}
        <div className="w-full">
          <div
            className="flex items-end gap-3 md:gap-4 border-b-2 border-gray-900"
            style={{ height: CHART_HEIGHT }}
          >
            {skills.map((skill, i) => (
              <div
                key={skill.name}
                className="flex-1 h-full flex flex-col justify-end items-center"
              >
                <span className="text-xs font-bold text-gray-500 mb-2">
                  {skill.value}
                </span>

                <div className="w-full flex justify-center h-full items-end">
                  <div
                    className="relative w-full max-w-[52px] bg-black transition-all ease-out"
                    style={{
                      height: inView ? `${skill.value}%` : "0%",
                      transitionDuration: "1000ms",
                      transitionDelay: `${i * 80}ms`,
                    }}
                  >
                    <span className="absolute top-0 left-0 w-full h-1.5 bg-lime-400"></span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Labels */}
          <div className="flex gap-3 md:gap-4 mt-5">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex-1 text-center"
              >
                <span className="text-[10px] md:text-xs font-black uppercase tracking-wide text-gray-900">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;