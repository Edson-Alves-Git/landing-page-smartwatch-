import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-20 border-t border-white/5 bg-zinc-950 flex flex-col items-center gap-8 max-w-[1280px] mx-auto px-6">
      <div className="text-lg font-black text-white font-inter tracking-widest">ELITE WATCH</div>
      <ul className="flex flex-wrap justify-center gap-6">
        {['Privacy Policy', 'Terms of Service', 'Warranty', 'Support'].map((item) => (
          <li key={item}>
            <a className="text-zinc-500 hover:text-emerald-400 transition-colors text-xs uppercase tracking-widest" href="#">
              {item}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-xs text-zinc-500 uppercase tracking-widest">© 2024 ELITE PERFORMANCE TECH. ALL RIGHTS RESERVED.</p>
    </footer>
  );
};

export default Footer;
