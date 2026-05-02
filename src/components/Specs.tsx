import React from 'react';
import { motion } from 'framer-motion';

const Specs = () => {
  const specs = [
    { icon: 'language', text: 'Suporte a Português' },
    { icon: 'directions_run', text: 'Contador de Passos' },
    { icon: 'local_fire_department', text: 'Gasto Calórico' },
    { icon: 'history', text: 'Histórico de Atividades' }
  ];

  return (
    <section className="py-section-padding-y bg-surface border-t border-white/5" id="specs">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="text-center mb-stack-lg">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-headline-lg text-white"
          >
            Engenharia de <span className="text-primary-fixed">Precisão</span>.
          </motion.h2>
          <p className="text-body-md text-on-surface-variant mt-4">Design sofisticado em duas opções de acabamento premium.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-sm">
          {/* Color Showcase */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white rounded-xl overflow-hidden border border-white/5 relative group p-6 flex items-center justify-center"
          >
            <img 
              alt="Watch Colors Silver and Graphite" 
              className="w-full h-auto max-h-[400px] object-contain transition-transform duration-500 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ui35Yx9ubAZjPxaBSrdnJb34dnd1lTKlNRpevg_uWMGV_OHywD2qObC1LzNn-vjflI0sBAsrkuFED0UKYCZe10pC2ve3obT6IsaX-FF3EQzpknxlfyXlwCXx-DSXjXsez9UCOWZ4QpjhmKULLp-62LQ10q8pmz3UHlKrj6WbydusLqnuxjUly4mc5uoP5XQbVUADEsDxbPpNVeJvxpt0zPuqwzrtAkWdrIC6xNvAPOFGj_q5RhTxCHxXJhYRGK0Hh7Lmss9fT4j"
            />
          </motion.div>
          
          {/* Box Contents */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white rounded-xl border border-white/5 flex flex-col justify-center relative overflow-hidden p-6 group"
          >
            <img 
              alt="What is in the box" 
              className="w-full h-auto max-h-[400px] object-contain transition-transform duration-500 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida/ADBb0uh-VNHzd3XyuTzuQtch_Wj7wc4LKQYlDDsSIrNz6UnZxPDVj_a5RPGD6vUoNGchMoNc_Z1C9J5mt328Hf_PG_iXukD99rTkh8vYiaVOB7scQuVjfNRu0tJ8eJE9p0WV2KF3UQjJBj1IvHM88OaROXS-2ky7HWpPiXcp7Wl-JcZ2iyCBK3-_pm92r28qJ5YGGe2PU0j6rxVxpBqgbMsJEvQpS-hFnrKveNPHVtnwmX0O3CxEMflFaGAmsDEIrdLW1FMxgyXmFPk"
            />
          </motion.div>
          
          {/* Specs List */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4 bg-surface-container-lowest rounded-xl p-stack-md border border-white/5 flex flex-wrap gap-x-12 gap-y-6 items-center justify-center mt-6"
          >
            {specs.map((spec, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary/70">{spec.icon}</span>
                <span className="text-label-sm text-on-surface uppercase">{spec.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Specs;
