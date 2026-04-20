'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const features = [
  { icon: 'bolt', title: 'PONTUAÇÃO AO VIVO', desc: 'Seus pontos atualizam a cada round, integrados ao placar real da partida.' },
  { icon: 'live_tv', title: 'SINCRONIZADO COM A STREAM', desc: 'Veja suas posições direto na transmissão do Gaules sem sair do jogo.' },
  { icon: 'notifications_active', title: 'ALERTAS EM TEMPO REAL', desc: 'Notificações instantâneas quando seus jogadores fizerem uma jogada épica.' },
  { icon: 'trending_up', title: 'RANKING DINÂMICO', desc: 'O ranking muda a cada round. Mantenha o topo até o último segundo.' },
]

export default function LiveSyncPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center">
        {/* Animated glow */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/15 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-24 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-surface-container-high border border-outline-variant/20 px-6 py-3 rounded-full mb-8">
              <span className="text-[10px] font-headline font-black text-on-surface-variant uppercase tracking-widest">🔒 EM DESENVOLVIMENTO</span>
            </div>

            <h1 className="editorial-title text-6xl md:text-9xl font-black text-white uppercase mb-4">
              LIVE
              <br />
              <span className="text-primary">SYNC</span>
            </h1>

            <p className="text-on-surface-variant text-lg md:text-xl font-body leading-relaxed max-w-2xl mx-auto mb-12">
              A próxima evolução do Fantasy da Tribo. Pontuação em tempo real sincronizada com a transmissão ao vivo do Gaules.
            </p>

            {/* Fake "live" indicator */}
            <div className="inline-flex items-center gap-3 bg-surface-container-high border border-primary/20 px-6 py-4 rounded-2xl">
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-3 h-3 bg-primary rounded-full"
              />
              <span className="font-headline font-black text-primary uppercase tracking-widest text-sm">PONTUA A CADA ROUND</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 hover:border-primary/20 transition-colors"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary text-2xl">{feat.icon}</span>
                </div>
                <h3 className="editorial-title text-xl font-black text-white uppercase mb-3">{feat.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="editorial-title text-4xl font-black text-white uppercase mb-4">
            ENQUANTO ISSO...
          </h2>
          <p className="text-on-surface-variant text-base mb-8">
            Monte seu elenco agora e comece a acumular pontos no ranking.
          </p>
          <Link
            href="/lineup/iem-rio-2026"
            className="inline-flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-xl font-headline font-black uppercase tracking-widest text-sm hover:bg-primary/90 transition-all"
          >
            <span className="material-symbols-outlined">add_circle</span>
            MONTAR ELENCO
          </Link>
        </div>
      </section>
    </div>
  )
}
