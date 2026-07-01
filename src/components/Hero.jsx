import { useState, useEffect } from "react";

function Hero() {
  const fullText = "Rodelyn\nMalunes";
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = 120;
    const deletingSpeed = 60;
    const pauseAfterTyping = 1500;
    const pauseAfterDeleting = 500;

    let timeout;

    if (!isDeleting && displayedText === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), pauseAfterTyping);
    } else if (isDeleting && displayedText === "") {
      timeout = setTimeout(() => setIsDeleting(false), pauseAfterDeleting);
    } else {
      timeout = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? fullText.slice(0, prev.length - 1)
            : fullText.slice(0, prev.length + 1)
        );
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting]);

  useEffect(() => {
    const cursorBlink = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorBlink);
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Rodelyn_Malunes_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header id="hero" className="relative min-h-screen bg-white">
      {/* Background Image */}
      <div className="absolute inset-2 sm:inset-3 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
        <img
          src="/rode.png"
          alt="Rodelyn Malunes"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center items-start ml-0 sm:ml-50 md:ml-60 lg:ml-80 xl:ml-100 px-6 sm:px-10 md:px-12 lg:px-20 max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl text-left">
        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.4em] text-gray-600 mb-4 sm:mb-6 font-bold">
          Hi, I'm
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-black leading-[0.95] sm:leading-[0.9] mb-4 sm:mb-6 tracking-tight uppercase italic whitespace-pre-line min-h-[2.4em] sm:min-h-[2.2em] md:min-h-[2.1em]">
          {displayedText}
          <span
            className={`${
              showCursor ? "opacity-100" : "opacity-0"
            } transition-opacity duration-100`}
          >
            |
          </span>
        </h1>

        <p className="text-sm sm:text-lg md:text-xl text-gray-500 tracking-[0.15em] sm:tracking-[0.2em] uppercase font-semibold">
          WEB DEVELOPER
        </p>

        <div className="mt-6 sm:mt-10 flex flex-wrap gap-3 sm:gap-4">
          <a
            href="#projects"
            className="px-5 sm:px-8 py-2.5 sm:py-3 bg-black text-white text-xs sm:text-sm uppercase tracking-widest font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            View Work
          </a>

          <a
            href="#contact"
            className="px-5 sm:px-8 py-2.5 sm:py-3 border-2 border-black text-black text-xs sm:text-sm uppercase tracking-widest font-bold rounded-full bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl hover:bg-black hover:text-white hover:-translate-y-0.5 transition-all duration-300"
          >
            Contact
          </a>

          <button
            onClick={handleDownloadResume}
            className="px-5 sm:px-8 py-2.5 sm:py-3 border-2 border-black text-black text-xs sm:text-sm uppercase tracking-widest font-bold rounded-full bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl hover:bg-black hover:text-white hover:-translate-y-0.5 transition-all duration-300"
          >
            Download Resume
          </button>
        </div>
      </div>
    </header>
  );
}

export default Hero;