import React from 'react';

const Navbar = () => {
  return (
    <nav className="hidden md:flex fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="flex justify-between items-center px-6 py-4 max-w-[1280px] mx-auto w-full">
        <div className="text-xl font-bold tracking-tighter text-white font-inter">ELITE WATCH</div>
        <ul className="flex gap-8 items-center">
          {['Features', 'Health', 'Specs', 'Reviews'].map((item) => (
            <li key={item}>
              <a 
                className="text-zinc-400 hover:text-white transition-colors text-label-sm uppercase" 
                href={`#${item.toLowerCase()}`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <a 
          className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full text-label-sm hover:opacity-80 transition-opacity uppercase" 
          href="#pricing"
        >
          Buy Now
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
