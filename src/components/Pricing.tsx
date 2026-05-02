import React from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
  return (
    <section className="py-section-padding-y bg-background relative border-t border-white/5" id="pricing">
      <div className="max-w-4xl mx-auto px-gutter text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center justify-center gap-2 mb-stack-md px-4 py-2 bg-surface-variant rounded-full border border-white/10"
        >
          <span className="material-symbols-outlined text-primary text-[20px]">shield</span>
          <span className="text-label-sm text-white uppercase tracking-widest">Qualidade Original Garantida</span>
        </motion.div>
        
        <h2 className="text-display-xl text-[48px] md:text-display-xl text-white mb-stack-sm leading-tight">
          Acesso à <br/><span className="text-primary-fixed">Alta Performance</span>.
        </h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="my-stack-md p-stack-md bg-surface-container-high rounded-2xl border border-primary/20 shadow-[0_0_50px_rgba(0,230,118,0.05)]"
        >
          <p className="text-on-surface-variant line-through mb-2 text-lg">De R$ 289,00</p>
          <div className="flex items-end justify-center gap-2 mb-6">
            <span className="text-body-lg text-white mb-2">por apenas</span>
            <span className="text-display-xl text-primary text-[64px] leading-none">R$ 187,00</span>
          </div>
          <button className="w-full md:w-auto bg-primary text-on-primary px-12 py-5 rounded-full text-[16px] font-bold uppercase tracking-widest hover:opacity-90 hover:scale-[1.02] transition-all duration-300 shadow-[0_4px_20px_rgba(117,255,158,0.2)]">
            GARANTIR MEU SMARTWATCH AGORA
          </button>
          <p className="text-xs text-on-surface-variant mt-4 font-inter uppercase tracking-tighter">Pagamento seguro. Frete rápido para todo o Brasil.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
