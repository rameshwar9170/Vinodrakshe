import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function SectionTitle({ eyebrow, title, subtitle, center = false, light = false, className = '' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`${center ? 'text-center' : ''} ${className}`}
    >
      {eyebrow && (
        <span className={`inline-block text-xs font-semibold tracking-widest uppercase mb-2 ${light ? 'text-gold-light' : 'text-saffron'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-serif text-section font-bold mb-2.5 ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {center && <div className={`gold-divider mx-auto mb-3 ${light ? 'opacity-60' : ''}`} />}
      {!center && <div className={`gold-divider mb-3 ${light ? 'opacity-60' : ''}`} />}
      {subtitle && (
        <p className={`text-base leading-relaxed max-w-2xl ${center ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-text-muted'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
