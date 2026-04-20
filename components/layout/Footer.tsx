import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-16 border-t border-white/5">
      <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between px-12 max-w-[1920px] mx-auto">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="text-2xl font-bold text-white tracking-tighter font-headline">FANTASY DA TRIBO</span>
          <p className="font-label uppercase tracking-widest text-[10px] text-on-surface-variant max-w-xs text-center md:text-left">
            © 2026 FANTASY DA TRIBO. POWERED BY THE TRIBO. ALL RIGHTS RESERVED.
          </p>
        </div>
        <nav className="flex flex-wrap justify-center gap-8">
          {['Termos de Serviço', 'Privacidade', 'Discord', 'Suporte'].map(item => (
            <a
              key={item}
              href="#"
              className="font-label uppercase tracking-widest text-xs text-on-surface-variant hover:text-primary-container transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
