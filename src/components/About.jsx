function About() {
  return (
    <section
      id="about"
      className="bg-white py-28 px-6 md:px-16 lg:px-24 rounded-[3rem] md:rounded-[4rem] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-400 mb-4">
            About Me
          </p>
          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Designing &
            <br />
            Building Digital
            <br />
            Experiences.
          </h2>
        </div>

        {/* Laptop Mockup */}
        <div className="flex justify-center">
          <div className="w-full max-w-5xl">
            {/* Laptop Screen */}
            <div className="bg-[#0a0a0a] rounded-[2rem] p-3 md:p-4 shadow-2xl">
              {/* Camera notch */}
              <div className="flex justify-center mb-2">
                <div className="w-2 h-2 rounded-full bg-gray-700" />
              </div>

              {/* Screen content */}
              <div className="bg-white rounded-[1.25rem] p-6 sm:p-10 md:p-14 overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                  {/* Left */}
                  <div
                    className="bg-black text-white rounded-[2rem] p-8 md:p-10 shadow-xl flex items-center
                               transition-transform duration-300 hover:-translate-y-1"
                  >
                    <p className="text-base md:text-lg leading-8 md:leading-9 text-gray-200">
                      I'm a Full Stack Software Developer passionate about
                      creating modern web applications that combine
                      beautiful user interfaces with scalable backend
                      systems.
                      <br />
                      <br />
                      I enjoy transforming complex business problems into
                      simple, intuitive digital experiences using modern
                      technologies such as React, Next.js, FastAPI, Python,
                      PostgreSQL, and AI-powered solutions.
                    </p>
                  </div>

                  {/* Right */}
                  <div className="space-y-5">
                    <div
                      className="bg-gray-50 rounded-[1.5rem] p-6 md:p-7 shadow-lg border border-gray-100
                                 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                    >
                      <p className="text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">
                        Experience
                      </p>
                      <h3 className="text-xl md:text-2xl font-black">
                        Full Stack Development
                      </h3>
                      <p className="text-gray-600 mt-2 text-sm md:text-base">
                        Building scalable applications from frontend to
                        backend.
                      </p>
                    </div>

                    <div
                      className="bg-gray-50 rounded-[1.5rem] p-6 md:p-7 shadow-lg border border-gray-100
                                 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                    >
                      <p className="text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">
                        Focus
                      </p>
                      <h3 className="text-xl md:text-2xl font-black">
                        Web • AI • Cloud
                      </h3>
                      <p className="text-gray-600 mt-2 text-sm md:text-base">
                        Creating performant applications with clean
                        architecture and exceptional user experiences.
                      </p>
                    </div>

                    <div
                      className="bg-gray-50 rounded-[1.5rem] p-6 md:p-7 shadow-lg border border-gray-100
                                 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                    >
                      <p className="text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">
                        Location
                      </p>
                      <h3 className="text-xl md:text-2xl font-black">
                        Philippines
                      </h3>
                      <p className="text-gray-600 mt-2 text-sm md:text-base">
                        Available for remote and on-site opportunities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop Base */}
            <div className="relative mx-auto h-4 md:h-5 w-[104%] -ml-[2%] bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] rounded-b-2xl shadow-xl">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 w-20 md:w-28 h-1.5 md:h-2 bg-[#2a2a2a] rounded-b-md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
