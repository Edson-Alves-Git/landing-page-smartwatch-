import React from 'react';
import { motion } from 'framer-motion';

const Connectivity = () => {
  return (
    <section className="py-section-padding-y bg-surface" id="features">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 relative"
          >
            <div className="bg-surface-container-high/50 backdrop-blur-md rounded-xl p-stack-md border border-white/10 relative z-10 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img 
                alt="Smartwatch Connectivity Detail" 
                className="w-full h-auto rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.5)] transform hover:scale-105 transition-transform duration-700 bg-white" 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugPYLI1H-CcoeNx2EZtNZbB4KK0TXP1JTvZxjyBf86wnrOgUvw2WOBGJ2gQBV-YA2P-5mKr7quXJFm9e12huF8oaRuQL9kTkhAZD71zgAxjZ0RK_29J9LR7g28l-X142U4Cq4cgm210nV5Suyticyv7vNPSFlSOQQjtBLArDavYAhei4d0wQSgmncsxxsrDe8AtdnwlRiC7DDydJJM-hRyff-BRZp7hljURXrpvZbn73MI86m4vjGn-ZXttgSjKv-wT_EcxtFH2"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[100px] z-0 rounded-full"></div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="text-headline-lg text-white mb-stack-md">Nunca perca o que <span className="text-primary-fixed">importa.</span></h2>
            <p className="text-body-md text-on-surface-variant mb-stack-lg">Mantenha-se conectado sem tirar o celular do bolso. Notificações inteligentes e controle total direto do seu pulso.</p>
            <ul className="space-y-stack-sm">
              {[
                { icon: 'chat', title: 'Mensagens Instantâneas', desc: 'Receba alertas do WhatsApp, Telegram e Instagram em tempo real.' },
                { icon: 'call', title: 'Chamadas no Pulso', desc: 'Atenda e recuse ligações com um simples toque na tela.' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-surface-variant text-primary border border-white/5">
                    <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-[20px] font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-on-surface-variant text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Connectivity;
