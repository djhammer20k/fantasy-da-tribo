'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { events } from '@/data/events'
import TournamentCard from '@/components/cards/TournamentCard'

const steps = [
  {
    icon: 'emoji_events',
    number: '01',
    title: 'ESCOLHA O TORNEIO',
    desc: 'Selecione um torneio ativo da BLAST, IEM ou Major.',
  },
  {
    icon: 'group_add',
    number: '02',
    title: 'MONTE SEU ELENCO',
    desc: '6 jogadores com $50.000 de orçamento. IGL, AWP, 3 Riflers e Coach.',
  },
  {
    icon: 'leaderboard',
    number: '03',
    title: 'COMPETE NA LIGA',
    desc: 'Pontue com as performances reais e suba no ranking.',
  },
]

export default function LandingPage() {
  const activeEvents = events.filter(e => e.status === 'active' || e.status === 'upcoming').slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      {/* ── HERO ── */}
      <section className="relative overflow-hidden hero-gradient min-h-[90vh] flex items-center">
        {/* Animated background orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-tertiary/8 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 bg-tertiary/10 border border-tertiary/20 px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-tertiary rounded-full animate-pulse" />
              <span className="text-tertiary font-headline font-black text-[10px] uppercase tracking-widest">
                IEM RIO 2026 · MERCADO ABERTO
              </span>
            </div>

            <h1 className="editorial-title text-6xl md:text-8xl lg:text-[120px] font-black leading-none text-white uppercase mb-6 text-shadow-hero">
              FANTASY
              <br />
              <span className="text-primary">DA TRIBO</span>
            </h1>

            <p className="text-on-surface-variant text-lg md:text-xl font-body leading-relaxed max-w-2xl mb-10">
              Monte seu elenco dos melhores jogadores de CS2, compete com a comunidade Gaules e domine o ranking da Tribo.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/lineup/iem-rio-2026"
                className="inline-flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-xl font-headline font-black uppercase tracking-widest text-sm hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
              >
                <span className="material-symbols-outlined text-xl">add_circle</span>
                MONTAR ELENCO
              </Link>
              <Link
                href="/ranking"
                className="inline-flex items-center gap-3 bg-surface-container-high text-white px-8 py-4 rounded-xl font-headline font-black uppercase tracking-widest text-sm hover:bg-surface-container-highest transition-all"
              >
                <span className="material-symbols-outlined text-xl">leaderboard</span>
                VER RANKING
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-primary font-headline font-black text-[10px] uppercase tracking-widest mb-3">
              COMO FUNCIONA
            </p>
            <h2 className="editorial-title text-4xl md:text-5xl font-black text-white uppercase">
              SIMPLES ASSIM
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10"
              >
                <div className="text-[80px] font-black font-headline text-outline-variant/20 leading-none absolute top-4 right-6 select-none">
                  {step.number}
                </div>
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary text-2xl">{step.icon}</span>
                </div>
                <h3 className="editorial-title text-xl font-black text-white uppercase mb-3">{step.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACTIVE TOURNAMENTS ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-primary font-headline font-black text-[10px] uppercase tracking-widest mb-2">
                AGORA
              </p>
              <h2 className="editorial-title text-4xl md:text-5xl font-black text-white uppercase">
                TORNEIOS
              </h2>
            </div>
            <Link
              href="/torneios"
              className="text-on-surface-variant hover:text-white font-headline font-black text-xs uppercase tracking-widest transition-colors flex items-center gap-1"
            >
              VER TODOS
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeEvents.map((event, i) => (
              <motion.div
                key={event.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <TournamentCard event={event} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMING SOON: LIVE SYNC + GAUPOINTS ── */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Live Sync Teaser */}
            <div className="relative bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-surface-container-highest px-3 py-1 rounded-full mb-6">
                  <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">🔒 EM BREVE</span>
                </div>
                <h3 className="editorial-title text-3xl font-black text-white uppercase mb-3">
                  LIVE SYNC
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Acompanhe a transmissão do Gaules e veja seus pontos atualizando em tempo real, direto na stream.
                </p>
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-sm">bolt</span>
                  <span className="text-[10px] font-headline font-black uppercase tracking-widest">PONTUA EM TEMPO REAL</span>
                </div>
              </div>
            </div>

            {/* Gaupoints Teaser */}
            <div className="relative bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 overflow-hidden group hover:border-tertiary/30 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-tertiary/5 to-transparent pointer-events-none" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-surface-container-highest px-3 py-1 rounded-full mb-6">
                  <span className="text-[9px] font-headline font-black text-on-surface-variant uppercase tracking-widest">🔒 EM BREVE</span>
                </div>
                <h3 className="editorial-title text-3xl font-black text-white uppercase mb-3">
                  GAUPOINTS
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Ganhe pontos assistindo ao Gaules, troque por vantagens exclusivas no Fantasy da Tribo.
                </p>
                <div className="flex items-center gap-2 text-tertiary">
                  <span className="material-symbols-outlined text-sm">stars</span>
                  <span className="text-[10px] font-headline font-black uppercase tracking-widest">RECOMPENSAS EXCLUSIVAS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
