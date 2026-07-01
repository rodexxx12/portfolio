import React from 'react';

function Contact() {
  return (
    <section id="contact" className="bg-white text-black py-24 px-8 md:px-24 max-w-7xl mx-auto">
      {/* Editorial Header */}
      <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500 mb-8">
        Get in Touch
      </h2>
      
      <div className="grid md:grid-cols-2 gap-16 items-end">
        {/* Bold Contact Point */}
        <div>
        
          <p className="text-xl font-medium underline decoration-4 underline-offset-8">
            rodelynmalunes980@gmail.com
          </p>
        </div>

        {/* Minimalist Link Stack */}
        <div className="flex flex-col gap-6 text-sm uppercase tracking-widest font-bold">
          <a 
            href="https://github.com/rodexxx12" 
            className="group flex items-center justify-between border-b border-black py-4 hover:bg-black hover:text-white transition-colors duration-300 px-2"
          >
            GitHub <span>&#8594;</span>
          </a>
          <a 
            href="https://www.linkedin.com/in/rodelyn-malunes-4b0383359/" 
            className="group flex items-center justify-between border-b border-black py-4 hover:bg-black hover:text-white transition-colors duration-300 px-2"
          >
            LinkedIn <span>&#8594;</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;