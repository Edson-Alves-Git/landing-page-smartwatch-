import React from 'react';
import { motion } from 'framer-motion';

const Health = () => {
  const cards = [
    { icon: 'favorite', title: 'Monitoramento Cardíaco', desc: 'Acompanhamento contínuo da sua frequência cardíaca para treinos seguros.', tag: 'BPM', color: 'text-primary' },
    { icon: 'bedtime', title: 'Qualidade do Sono', desc: 'Análise de fases do sono para garantir noites reparadoras.', tag: 'SLEEP', color: 'text-secondary-container' },
    { icon: 'water_drop', title: 'Lembretes Vitais', desc: 'Alertas para hidratação e medicação para manter sua rotina em dia.', tag: 'ALERTS', color: 'text-tertiary-container' },
    { icon: 'blood_pressure', title: 'Pressão Arterial', desc: 'Estimativas e monitoramento para maior controle da sua saúde cardiovascular.', tag: 'BP', color: 'text-error-container' }
  ];

  return (
    <section className="py-section-padding-y bg-background relative overflow-hidden" id="health">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent bg-[length:20px_20px]"></div>
      <div className="max-w-container-max mx-auto px-gutter relative z-10 text-center mb-stack-lg">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-headline-lg text-white max-w-3xl mx-auto"
        >
          Seu laboratório pessoal de saúde <span className="text-primary-fixed">24/7</span>.
        </motion.h2>
      </div>
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-sm">
          {/* Data Card 1 */}
          <HealthCard card={cards[0]} index={0} />
          
          {/* Main Visual Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-1 md:row-span-2 relative rounded-xl overflow-hidden group bg-white border border-white/10"
          >
            <img 
              alt="Health Monitoring Metrics" 
              className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ugjzlVTEgBYeEa3Yk_FicrA7RXYcQGN7BbJK76Cc-IZ_FGSoldMgHSrZSYamlBOstS6kHU8BXIYq2ONAUQAA7WIwRkif8YAJC-Kwv39SEBfsZmT576TTfbIyqBkfZF6px_AZkjffAWjLdbtxD45y4UvXRAIL-6wFYBJ_-3W2HOWmgtE6kLZcDrfn5GImPEjjavBI0PxXNntRYqMGCv-MMe0fle-z2_OzN7lZ7sY92zl7fzQTRuRhjxPEq7FwWz_6to3DFzJvnNZ"
            />
            <div className="absolute bottom-stack-md left-stack-sm right-stack-sm z-20 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-variant/80 backdrop-blur-md border border-white/10">
                <span className="material-symbols-outlined text-primary text-[16px] animate-pulse">vital_signs</span>
                <span className="text-label-sm text-white uppercase">Dados Precisos</span>
              </div>
            </div>
          </motion.div>

          {/* Other Cards */}
          <HealthCard card={cards[1]} index={2} />
          <HealthCard card={cards[2]} index={3} className="md:col-start-1" />
          <HealthCard card={cards[3]} index={4} className="md:col-start-3" />
        </div>
      </div>
    </section>
  );
};

const HealthCard = ({ card, index, className = "" }: { card: any, index: number, className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    className={`bg-surface-container rounded-xl p-stack-md border border-white/5 hover:border-primary/30 transition-colors duration-300 ${className}`}
  >
    <div className="flex items-center justify-between mb-stack-sm">
      <span className={`p-2 rounded-lg bg-surface-variant ${card.color}`}>
        <span className="material-symbols-outlined">{card.icon}</span>
      </span>
      <span className="px-2 py-1 rounded-full bg-surface-variant text-on-surface-variant text-[10px] font-semibold uppercase">{card.tag}</span>
    </div>
    <h3 className="text-[24px] font-semibold text-white mb-2">{card.title}</h3>
    <p className="text-on-surface-variant text-sm">{card.desc}</p>
  </motion.div>
);

export default Health;
