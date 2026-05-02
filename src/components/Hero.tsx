import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <header className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-background">
      <div className="relative z-10 max-w-container-max mx-auto px-gutter flex flex-col md:flex-row items-center justify-between w-full gap-12 py-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2"
        >
          <span className="px-4 py-1.5 rounded-full bg-surface-variant text-on-surface-variant text-label-sm uppercase mb-stack-sm border border-white/10">
            The Ultimate Personal Assistant
          </span>
          <h1 className="text-display-xl text-[40px] md:text-[60px] lg:text-display-xl text-white mb-stack-md leading-tight">
            Sua Vida em <span className="text-primary-fixed">Sincronia Total</span>: Conectividade e Saúde no seu Pulso.
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mb-stack-lg">
            O assistente pessoal definitivo para quem busca produtividade, estilo e bem-estar. Design premium com tecnologia de ponta.
          </p>
          <a className="bg-primary-container text-on-primary-container px-10 py-4 rounded-full text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center gap-2" href="#pricing">
            Descubra Agora <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <img 
            alt="Elite Watch Hero Image" 
            className="w-full max-w-lg h-auto object-contain rounded-2xl shadow-2xl" 
            src="https://lh3.googleusercontent.com/aida/ADBb0uhR4ppsiuv9JBEHirq4dTIUXgEnyqPrb5lzsPYn8ipP5A12Bny7WAa9_9Bu9NQyzDltCKU_xr9RpSQxapigxsldakLtKyhtM4amNpb0eOuKiT6rgNlQOlHTxVMNJ9TT6lHCT1JeghDJxDgPzbhiKA9jMHJbOTjpNCXxH6OaOyS0eJMLn8CXI5NzlAzl95Z3JJgzaK8dB__TeelTpbPeTIRuDUhkKqiC2KteoGBc_w08M_Lp-J20JD5clcz_AAjlk1SW3DwmlC1q"
          />
        </motion.div>
      </div>
    </header>
  );
};

export default Hero;
