'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const rewards = [
  { points: 500, label: 'BÔNUS DE ORÇAMENTO', desc: '+$5.000 de saldo no próximo torneio', icon: 'wallet' },
  { points: 1000, label: 'BOOST DE PONTUAÇÃO', desc: '2x pontos por 24 horas', icon: 'bolt' },
  { points: 2500, label: 'PICK ESPECIAL', desc: 'Escolha um jogador fora do orçamento', icon: 'star' },
  { points: 5000, label: 'LIGA EXCLUSIVA', desc: 'Acesso à liga secreta da Tribo', icon: 'lock_open' },
]

const howToEarn = [
  { icon: 'live_tv', title: 'ASSISTIR AO GAULES', points: '+10 pts/hora' },
  { icon: 'emoji_events', title: 'VENCER NA LIGA', points: '+50 pts/semana' },
  { icon: 'group_add', title: 'CONVIDAR AMIGOS', points: '+100 pts/amigo' },
  { icon: 'check_circle', title: 'ELENCO COMPLETO', points: '+25 pts/torneio' },
]

export default function GaupointsPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.25, 0.1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-tertiary/10 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-24 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-surface-container-high border border-tertiary/20 px-6 py-3 rounded-full mb-8">
              <span className="material-symbols-outlined text-tertiary text-sm">stars</span>
              <span className="text-[10px] font-headline font-black text-tertiary uppercase tracking-widest">🔒 EM BREVE</span>
            </div>

            <h1 className="editorial-title text-6xl md:text-9xl font-black text-white uppercase mb-4">
              GAU
              <span className="text-tertiary">POINTS</span>
            </h1>

            <p className="text-on-surface-variant text-lg md:text-xl font-body leading-relaxed max-w-2xl mx-auto mb-8">
              Ganhe pontos assistindo à stream do Gaules e troque por vantagens exclusivas no Fantasy da Tribo.
            </p>

            {/* Mock balance */}
            <div className="inline-flex items-center gap-4 bg-surface-container-high border border-tertiary/20 px-8 py-5 rounded-2xl">
              <span className="material-symbols-outlined text-tertiary text-3xl">stars</span>
              <div className="text-left">
                <p className="text-[9px] text-on-surface-variant font-headline font-black uppercase tracking-widest">SEU SALDO</p>
                <p className="editorial-title text-4xl font-black text-tertiary">0 PTS</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How to earn */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="editorial-title text-4xl font-black text-white uppercase">COMO GANHAR</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {howToEarn.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-container-low rounded-2xl p-6 text-center border border-outline-variant/10 hover:border-tertiary/20 transition-colors"
              >
                <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <span className="material-symbols-outlined text-tertiary text-xl">{item.icon}</span>
                </div>
                <h3 className="editorial-title text-sm font-black text-white uppercase mb-2">{item.title}</h3>
                <p className="text-tertiary font-headline font-black text-lg">{item.points}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="editorial-title text-4xl font-black text-white uppercase">RECOMPENSAS</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rewards.map((reward, i) => (
              <motion.div
                key={reward.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10 hover:border-tertiary/20 transition-colors relative overflow-hidden"
              >
                <div className="absolute top-4 right-4">
                  <span className="text-[9px] font-headline font-black text-tertiary bg-tertiary/10 border border-tertiary/20 px-2 py-1 rounded uppercase tracking-widest">
                    {reward.points.toLocaleString()} PTS
                  </span>
                </div>
                <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-tertiary text-xl">{reward.icon}</span>
                </div>
                <h3 className="editorial-title text-base font-black text-white uppercase mb-2">{reward.label}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-4">{reward.desc}</p>
                <button
                  disabled
                  className="w-full py-2 bg-surface-container-highest text-on-surface-variant font-headline font-black uppercase tracking-widest rounded-xl text-xs cursor-not-allowed opacity-50"
                >
                  EM BREVE
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="editorial-title text-3xl font-black text-white uppercase mb-4">
            COMECE ACUMULANDO AGORA
          </h2>
          <p className="text-on-surface-variant text-base mb-8">
            Monte seu elenco e suba no ranking para garantir os primeiros Gaupoints quando o sistema for lançado.
          </p>
          <Link
            href="/lineup/iem-rio-2026"
            className="inline-flex items-center gap-3 bg-tertiary text-on-tertiary px-8 py-4 rounded-xl font-headline font-black uppercase tracking-widest text-sm hover:bg-tertiary/90 transition-all"
          >
            <span className="material-symbols-outlined">add_circle</span>
            MONTAR ELENCO
          </Link>
        </div>
      </section>
    </div>
  )
}
