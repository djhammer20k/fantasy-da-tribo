'use client'

import { motion } from 'framer-motion'
import type { RankingEntry } from '@/data/rankings'

interface PodiumProps {
  top3: RankingEntry[]
}

const podiumConfig = [
  { pos: 1, order: 2, height: 'h-32', bg: 'bg-tertiary', textColor: 'text-on-tertiary', medal: '🥇', size: 'text-2xl' },
  { pos: 2, order: 1, height: 'h-24', bg: 'bg-surface-container-highest', textColor: 'text-on-surface', medal: '🥈', size: 'text-xl' },
  { pos: 3, order: 3, height: 'h-20', bg: 'bg-surface-container-high',    textColor: 'text-on-surface', medal: '🥉', size: 'text-lg' },
]

export default function Podium({ top3 }: PodiumProps) {
  return (
    <div className="flex items-end justify-center gap-2 mb-12 px-4">
      {podiumConfig.map(cfg => {
        const entry = top3.find(e => e.position === cfg.pos)
        if (!entry) return null
        return (
          <motion.div
            key={cfg.pos}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: cfg.pos * 0.15, duration: 0.5 }}
            className={`flex flex-col items-center order-${cfg.order}`}
            style={{ order: cfg.order }}
          >
            {/* Avatar */}
            <div className={`w-16 h-16 rounded-full bg-surface-container-highest border-4 ${
              cfg.pos === 1 ? 'border-tertiary gold-glow' : 'border-outline-variant/30'
            } flex items-center justify-center mb-2`}>
              <span className="font-headline font-black text-lg text-on-surface">
                {entry.username.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <span className="text-xl mb-1">{cfg.medal}</span>
            <p className="font-headline font-black text-white uppercase text-sm text-center mb-1">{entry.username}</p>
            <p className={`font-headline font-black ${cfg.size} ${cfg.pos === 1 ? 'text-tertiary' : 'text-on-surface-variant'}`}>
              {entry.points} PTS
            </p>
            {/* Podium block */}
            <div className={`w-28 ${cfg.height} ${cfg.bg} rounded-t-lg mt-3 flex items-center justify-center`}>
              <span className="editorial-title text-4xl font-black text-white/20">{cfg.pos}</span>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
