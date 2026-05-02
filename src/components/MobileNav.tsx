import React from 'react';

const MobileNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full z-50 md:hidden bg-emerald-400 shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
      <a 
        className="flex items-center justify-center gap-2 text-zinc-950 py-4 w-full active:scale-95 transition-transform" 
        href="#pricing"
      >
        <span className="material-symbols-outlined">shopping_cart</span>
        <span className="font-bold uppercase tracking-tighter">GET YOURS - R$ 187</span>
      </a>
    </nav>
  );
};

export default MobileNav;
