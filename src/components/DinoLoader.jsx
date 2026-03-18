import React from 'react'
import { motion } from 'framer-motion'

/**
 * DinoLoader — T-Rex con fuego 🔥 persiguiendo a un muñequito 🏃 + barra de progreso.
 * Úsalo en el estado "isConverting" de cualquier herramienta.
 */
const DinoLoader = ({ progress = 0, message = 'Convirtiendo en la nube...' }) => (
  <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
    {/* Escena: dino + fuego + víctima */}
    <div className="dino-track">
      {/* Muñequito huyendo (va adelante) */}
      <div className="dino-victim" title="¡Auxilio!">🏃</div>
      {/* Fuego lanzado por el dino */}
      <div className="dino-fire">🔥</div>
      {/* El T-Rex persiguiendo */}
      <div className="dino-sprite" title="¡Convirtiendo a toda velocidad!">🦖</div>
    </div>

    {/* Barra de progreso con glow */}
    <div style={{
      maxWidth: 460,
      margin: '0 auto 1.2rem',
      background: 'rgba(255,255,255,0.08)',
      borderRadius: 999,
      height: 10,
      overflow: 'hidden',
    }}>
      <motion.div
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5 }}
        style={{
          height: '100%',
          borderRadius: 999,
          background: 'linear-gradient(90deg, #6366f1, #ec4899, #f97316)',
          boxShadow: '0 0 14px rgba(239,68,68,0.7)',
        }}
      />
    </div>

    <h3 style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>{message}</h3>
    <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
      {Math.round(progress)}% — No cierres esta pestaña 🦕
    </p>
  </div>
)

export default DinoLoader

