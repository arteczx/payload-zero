import React, { useState, useEffect } from 'react';

const Hero = () => {
  const tagline = "Gravity is negotiable. Security is not.";
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    const intervalId = setInterval(() => {
      if (index <= tagline.length) {
        setText(tagline.slice(0, index));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(intervalId);
      }
    }, 50); // Typing speed

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="min-h-[60vh] flex flex-col justify-center items-start px-4 md:px-8 max-w-4xl mx-auto">
      <div className="mb-4 text-xs text-zp-terminal uppercase tracking-widest">
        &gt; SYSTEM_STATUS: OPERATIONAL
      </div>
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 h-auto min-h-[3em] md:min-h-[2em]">
        {text}
        <span className="animate-blink inline-block w-3 h-8 md:h-12 bg-zp-terminal ml-1 align-middle"></span>
      </h1>
      <p className="text-zp-light-gray max-w-2xl text-sm md:text-base leading-relaxed">
        We are the last authority in kinetic system security.
        Adversarial simulation for Aerospace, Defense, and Industrial sectors.
      </p>
    </section>
  );
};

export default Hero;
