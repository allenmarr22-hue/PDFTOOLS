import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Image, Monitor, Table, FileImage, Archive, FileText, Layers, Scissors, ChevronDown, Globe, Unlock, Shield, PenTool, FileX, Split, Mail, Phone, MessageCircle, User, MapPin, Search } from 'lucide-react'
import AdComponent from './AdComponent'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'

const ToolsDropdown = () => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const menuGroups = [
    {
      label: t('home.group_to_pdf'),
      color: '#6366f1',
      tools: [
        { title: t('tools.jpg_to_pdf'),         href: '/jpg-a-pdf',  icon: <Image size={16} color="#f59e0b" /> },
        { title: t('tools.word_to_pdf'),        href: '/word-a-pdf', icon: <FileText size={16} color="#3b82f6" /> },
        { title: t('tools.ppt_to_pdf'),         href: '/ppt-a-pdf',  icon: <Monitor size={16} color="#f97316" /> },
        { title: t('tools.excel_to_pdf'),       href: '/excel-a-pdf',icon: <Table size={16} color="#10b981" /> },
        { title: t('tools.html_to_pdf'),        href: '/html-a-pdf', icon: <Monitor size={16} color="#6366f1" /> },
      ],
    },
    {
      label: t('home.group_from_pdf'),
      color: '#ec4899',
      tools: [
        { title: t('tools.pdf_to_word'),       href: '/pdf-a-word', icon: <FileText size={16} color="#ec4899" /> },
        { title: t('tools.pdf_to_jpg'),        href: '/pdf-a-jpg',  icon: <FileImage size={16} color="#f59e0b" /> },
        { title: t('tools.pdf_to_ppt'),        href: '/pdf-a-ppt',  icon: <Monitor size={16} color="#f97316" /> },
        { title: t('tools.pdf_to_excel'),      href: '/pdf-a-excel',icon: <Table size={16} color="#10b981" /> },
        { title: t('tools.pdf_to_pdfa'),       href: '/pdf-a-pdfa', icon: <Archive size={16} color="#8b5cf6" /> },
      ],
    },
    {
      label: t('home.group_organize'),
      color: '#10b981',
      tools: [
        { title: t('tools.merge_pdf'),      href: '/unir-pdf',   icon: <Layers size={16} color="#6366f1" /> },
        { title: t('tools.edit_pdf'),       href: '/editar-pdf', icon: <Scissors size={16} color="#10b981" /> },
      ],
    },
    {
      label: t('home.group_security'),
      color: '#3b82f6',
      tools: [
        { title: t('tools.unlock_pdf'),     href: '/desbloquear-pdf', icon: <Unlock size={16} color="#3b82f6" /> },
        { title: t('tools.protect_pdf'),    href: '/proteger-pdf',    icon: <Shield size={16} color="#3b82f6" /> },
        { title: t('tools.sign_pdf'),       href: '/firmar-pdf',      icon: <PenTool size={16} color="#3b82f6" /> },
        { title: t('tools.redact_pdf'),     href: '/censurar-pdf',    icon: <FileX size={16} color="#3b82f6" /> },
        { title: t('tools.compare_pdf'),    href: '/comparar-pdf',    icon: <Split size={16} color="#3b82f6" /> },
      ],
    },
  ]

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(prev => !prev)}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: open ? 'white' : 'var(--text-muted)', fontWeight: open ? 700 : 500,
          fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.3rem',
          fontFamily: 'inherit', transition: 'color 0.2s', padding: 0
        }}
        onMouseEnter={e => !open && (e.currentTarget.style.color = 'white')}
        onMouseLeave={e => !open && (e.currentTarget.style.color = 'var(--text-muted)')}
      >
        {t('nav.tools')}
        <ChevronDown size={15} style={{ transition: 'transform 0.25s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }} />
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 14px)', right: 0,
          background: 'rgba(15, 23, 42, 0.97)', backdropFilter: 'blur(18px)',
          border: '1px solid rgba(255,255,255,0.1)', borderRadius: 18,
          boxShadow: '0 24px 60px -10px rgba(0,0,0,0.7)', padding: '1.5rem',
          display: 'grid', gridTemplateColumns: 'repeat(4, 200px)', gap: '1.5rem',
          zIndex: 9999, minWidth: 880,
        }}>
          {menuGroups.map(group => (
            <div key={group.label}>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: group.color, marginBottom: '0.8rem' }}>
                {group.label}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                {group.tools.map(tool => (
                  <Link key={tool.href} to={tool.href} onClick={() => setOpen(false)} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.55rem 0.75rem', borderRadius: 10, fontSize: '0.9rem', fontWeight: 500, transition: 'background 0.15s', cursor: 'pointer' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      {tool.icon}
                      {tool.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const KartIcon = ({ iconType, color, delay }) => {
  const Logo = () => {
    const textStyle = { fontSize: '12px', fontWeight: '900', fontFamily: 'Arial, sans-serif' };
    switch(iconType) {
      case 'word': return (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <rect x="4" y="2" width="16" height="20" rx="2" fill="white" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <text x="50%" y="65%" textAnchor="middle" fill="currentColor" style={textStyle}>W</text>
        </svg>
      )
      case 'excel': return (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <rect x="4" y="2" width="16" height="20" rx="2" fill="white" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <text x="50%" y="65%" textAnchor="middle" fill="currentColor" style={textStyle}>X</text>
        </svg>
      )
      case 'pdf': return (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <rect x="4" y="2" width="16" height="20" rx="2" fill="white" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <text x="50%" y="65%" textAnchor="middle" fill="currentColor" style={{ fontSize: '8px', fontWeight: '900' }}>PDF</text>
        </svg>
      )
      case 'ppt': return (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <rect x="4" y="2" width="16" height="20" rx="2" fill="white" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <text x="50%" y="65%" textAnchor="middle" fill="currentColor" style={textStyle}>P</text>
        </svg>
      )
      case 'zip': return (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <rect x="4" y="2" width="16" height="20" rx="2" fill="white" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <Archive size={12} strokeWidth={3} x={6} y={6} />
        </svg>
      )
      default: return <FileText size={20} />
    }
  }

  return (
    <motion.div
      initial={{ x: -150, opacity: 0 }}
      animate={{ 
        x: [0, 950], 
        opacity: [0, 1, 1, 0],
      }}
      transition={{ 
        duration: 8, 
        repeat: Infinity, 
        delay,
        ease: "linear"
      }}
      style={{ 
        position: 'absolute',
        left: -150,
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        filter: `drop-shadow(0 0 15px ${color}44)`,
      }}
    >
      <div style={{ position: 'relative', width: '50px', height: '40px' }}>
        {/* Chasis del Carrito */}
        <motion.div
          animate={{ y: [0, -1, 0.5, 0] }}
          transition={{ duration: 0.15, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: '8px',
            width: '45px',
            height: '14px',
            background: `linear-gradient(135deg, ${color}, #fff)`,
            borderRadius: '4px 10px 4px 4px',
            boxShadow: `0 4px 10px ${color}66`,
            border: '1px solid rgba(255,255,255,0.2)'
          }}
        >
          {/* Alerón trasero */}
          <div style={{
            position: 'absolute',
            left: '0',
            top: '-6px',
            width: '8px',
            height: '12px',
            background: color,
            borderRadius: '2px 2px 0 0',
            transform: 'skewX(-15deg)'
          }} />
        </motion.div>

        {/* El Logo (Piloto) montado arriba */}
        <motion.div
          animate={{ rotate: [-2, 2, -2], y: [0, -1, 0] }}
          transition={{ duration: 0.2, repeat: Infinity }}
          style={{
            position: 'absolute',
            top: '2px',
            left: '12px',
            color: '#fff',
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
          }}
        >
          <Logo />
        </motion.div>

        {/* Ruedas Animadas */}
        {/* Rueda Trasera */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 0.3, repeat: Infinity, ease: "linear" }}
          style={{
            position: 'absolute',
            bottom: '0',
            left: '8px',
            width: '10px',
            height: '10px',
            background: '#1a1a1a',
            borderRadius: '50%',
            border: `2px dashed ${color}`,
            boxShadow: '0 2px 4px rgba(0,0,0,0.8)'
          }}
        />
        {/* Rueda Delantera */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 0.3, repeat: Infinity, ease: "linear" }}
          style={{
            position: 'absolute',
            bottom: '0',
            right: '8px',
            width: '10px',
            height: '10px',
            background: '#1a1a1a',
            borderRadius: '50%',
            border: `2px dashed ${color}`,
            boxShadow: '0 2px 4px rgba(0,0,0,0.8)'
          }}
        />

        {/* Humo/Chispas del escape */}
        <motion.div
          animate={{ 
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
            x: [-5, -15]
          }}
          transition={{ duration: 0.4, repeat: Infinity }}
          style={{
            position: 'absolute',
            left: '-5px',
            bottom: '10px',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.4)',
            filter: 'blur(2px)'
          }}
        />
      </div>
    </motion.div>
  )
}

const HeaderIconTunnel = () => {
  const icons = [
    { type: 'word', color: '#185abd' },
    { type: 'pdf', color: '#ff0000' },
    { type: 'excel', color: '#107c41' },
    { type: 'ppt', color: '#d83b01' },
    { type: 'zip', color: '#ec4899' },
  ]

  return (
    <div className="header-tunnel" style={{ 
      flex: 1, 
      height: '54px', 
      margin: '0 3.5rem', 
      position: 'relative', 
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      background: 'rgba(15, 23, 42, 0.4)',
      borderRadius: '27px',
      border: '1px solid rgba(255,255,255,0.05)',
      boxShadow: 'inset 0 0 25px rgba(0,0,0,0.4)'
    }}>
      {/* Pista de carreras (líneas laterales) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'rgba(255,255,255,0.05)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'rgba(255,255,255,0.05)' }} />

      {/* Ráfagas de velocidad de fondo */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ x: [1000, -200], opacity: [0, 0.6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: "linear" }}
          style={{
            position: 'absolute',
            width: '80px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #fff, transparent)',
            top: `${10 + i * 12}%`,
            zIndex: 0
          }}
        />
      ))}

      {icons.map((item, idx) => (
        <KartIcon key={idx} iconType={item.type} color={item.color} delay={idx * 1.6} />
      ))}
    </div>
  )
}

const Layout = ({ children }) => {
  const { t, i18n } = useTranslation();
  const { currentUser, loginWithGoogle, logout } = useAuth()

  const [showTools, setShowTools] = useState(false)
  const [showLang, setShowLang] = useState(false)
  const toolsRef = useRef(null)
  const langRef = useRef(null)

  const languages = [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'pt', name: 'Português' },
    { code: 'de', name: 'Deutsch' },
  ]

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (toolsRef.current && !toolsRef.current.contains(event.target)) {
        setShowTools(false)
      }
      if (langRef.current && !langRef.current.contains(event.target)) {
        setShowLang(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const toggleLang = (lang) => {
    i18n.changeLanguage(lang)
    setShowLang(false)
  }

  const handleLogin = async () => {
    try {
      await loginWithGoogle()
    } catch (error) {
      console.error("Error al iniciar sesión:", error)
    }
  }

  const scrollToHelp = (e) => {
    e.preventDefault();
    const element = document.getElementById('ayuda');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#020617', color: '#f8fafc', overflowX: 'hidden' }}>
      {/* Background Glows */}
      <div style={{ position: 'fixed', top: '-10%', left: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-10%', right: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(236,72,153,0.05) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      {/* Modern Translucent Header */}
      <header style={{ 
        position: 'sticky', 
        top: 0, 
        zIndex: 100, 
        background: 'rgba(2, 6, 23, 0.85)', 
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        padding: '0.85rem 0',
        boxShadow: '0 4px 30px rgba(0,0,0,0.3)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* No-Star Energy Logo Area */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none', zIndex: 2 }}>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              style={{ position: 'relative', perspective: '1000px' }}
            >
              {/* Dynamic Aura / Energy Field */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.15, 1],
                  rotate: [0, 90, 180, 270, 360],
                  filter: [
                    'blur(12px) hue-rotate(0deg)', 
                    'blur(20px) hue-rotate(180deg)', 
                    'blur(12px) hue-rotate(360deg)'
                  ]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{ 
                  position: 'absolute', 
                  inset: -12, 
                  background: 'conic-gradient(from 0deg, #6366f1, #06b6d4, #ec4899, #6366f1)', 
                  opacity: 0.3, 
                  borderRadius: '12px',
                  zIndex: 0
                }} 
              />
              
              {/* Main 3D Logo Container */}
              <motion.div 
                style={{ 
                  position: 'relative', 
                  width: '56px', 
                  height: '56px', 
                  background: 'rgba(15, 23, 42, 0.95)', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  border: '1px solid rgba(255,255,255,0.25)',
                  boxShadow: '0 15px 35px rgba(0,0,0,0.6), inset 0 0 20px rgba(99,102,241,0.1)',
                  overflow: 'hidden',
                  zIndex: 1
                }}
              >
                {/* SVG Energy Document */}
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Document Base */}
                  <motion.path 
                    d="M4 4V20H20V8L16 4H4Z" 
                    stroke="url(#docGradient)" 
                    strokeWidth="1.5" 
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  />
                  {/* Internal Energy lines */}
                  <motion.path 
                    d="M8 10H16M8 14H16M8 18H12" 
                    stroke="rgba(255,255,255,0.4)" 
                    strokeWidth="1" 
                    strokeLinecap="round"
                  />
                  {/* Central Power Core */}
                  <motion.circle 
                    cx="14" cy="14" 
                    fill="url(#coreGradient)"
                    initial={{ r: 3 }}
                    animate={{ r: [2, 4, 2], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  
                  <defs>
                    <linearGradient id="docGradient" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#6366f1" />
                      <stop offset="1" stopColor="#ec4899" />
                    </linearGradient>
                    <radialGradient id="coreGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(14 14) rotate(90) scale(3)">
                      <stop stopColor="#fff" />
                      <stop offset="1" stopColor="#06b6d4" />
                    </radialGradient>
                  </defs>
                </svg>

                {/* Diagonal Shine Animation */}
                <motion.div 
                  animate={{ x: [-120, 240] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.5 }}
                  style={{ position: 'absolute', top: 0, left: 0, width: '45px', height: '200%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)', transform: 'rotate(25deg) translateY(-50%)' }} 
                />
              </motion.div>
            </motion.div>
            
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.9 }}>
              <motion.span 
                className="logo-text"
                style={{ 
                  fontSize: '2.1rem', 
                  fontWeight: 1000, 
                  letterSpacing: '-0.05em', 
                  background: 'linear-gradient(to bottom, #ffffff 40%, #94a3b8 100%)', 
                  WebkitBackgroundClip: 'text', 
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.4))'
                }}
              >
                PDF<span style={{ 
                  background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 50%, #06b6d4 100%)', 
                  WebkitBackgroundClip: 'text', 
                  WebkitTextFillColor: 'transparent'
                }}>TOOLS</span>
              </motion.span>
              <div className="logo-subtext" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#6366f1', letterSpacing: '0.3em', textTransform: 'uppercase' }}>ULTRA SUITE</span>
                <div style={{ height: '4px', width: '4px', borderRadius: '50%', background: '#06b6d4' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#94a3b8', letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.7 }}>PRO</span>
              </div>
            </div>
          </Link>

          {/* Animated Header Tunnel */}
          <HeaderIconTunnel />

          {/* Actions Area */}
          <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 2 }}>
            <nav className="header-nav" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              
              {/* Correct Tools Dropdown Component */}
              <ToolsDropdown />

              <a 
                href="#ayuda" 
                onClick={scrollToHelp}
                style={{ 
                  textDecoration: 'none', 
                  color: '#94a3b8', 
                  fontSize: '0.95rem', 
                  fontWeight: 600, 
                  transition: 'all 0.2s' 
                }} 
                onMouseEnter={(e) => { e.target.style.color = '#fff'; e.target.style.transform = 'translateY(-1px)' }} 
                onMouseLeave={(e) => { e.target.style.color = '#94a3b8'; e.target.style.transform = 'translateY(0)' }}
              >
                {t('nav.help')}
              </a>
            </nav>

            {/* Language Selector */}
            <div style={{ position: 'relative' }} ref={langRef}>
              <button 
                onClick={() => setShowLang(!showLang)}
                className="lang-selector"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.6rem 1.2rem', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: 600, transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              >
                <Globe size={18} color="#818cf8" /> 
                <span className="lang-name" style={{ minWidth: '70px' }}>{languages.find(l => l.code === i18n.language)?.name || 'Español'}</span>
                <ChevronDown size={14} style={{ opacity: 0.5 }} />
              </button>

              <AnimatePresence>
                {showLang && (
                  <motion.div 
                    initial={{ opacity: 0, y: 8, scale: 0.95 }} 
                    animate={{ opacity: 1, y: 0, scale: 1 }} 
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    style={{ position: 'absolute', top: '130%', right: 0, background: 'rgba(15, 23, 42, 0.98)', backdropFilter: 'blur(12px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', padding: '0.6rem', minWidth: '160px', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', zIndex: 1000 }}
                  >
                    {languages.map(lang => (
                      <button key={lang.code} onClick={() => toggleLang(lang.code)} style={{ width: '100%', padding: '0.75rem 1rem', background: i18n.language === lang.code ? 'rgba(99,102,241,0.15)' : 'none', border: 'none', color: i18n.language === lang.code ? '#818cf8' : '#94a3b8', textAlign: 'left', borderRadius: '10px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = i18n.language === lang.code ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)'} onMouseLeave={e => e.currentTarget.style.background = i18n.language === lang.code ? 'rgba(99,102,241,0.15)' : 'none'}>{lang.name}</button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Re-introduced User Auth UI */}
            <div style={{ paddingLeft: '0.5rem', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
              {currentUser ? (
                <div style={{ position: 'relative' }}>
                  <button 
                    onClick={() => logout()}
                    style={{ position: 'relative', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                    title="Cerrar Sesión"
                  >
                    <div style={{ position: 'absolute', inset: -3, background: 'linear-gradient(135deg, #6366f1, #ec4899)', borderRadius: '50%', opacity: 0.4, filter: 'blur(4px)' }} />
                    <img 
                      src={currentUser.photoURL} 
                      alt={currentUser.displayName} 
                      style={{ width: '38px', height: '38px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.8)', position: 'relative', boxShadow: '0 0 10px rgba(0,0,0,0.5)' }} 
                    />
                  </button>
                </div>
              ) : (
                <motion.button 
                  whileHover={{ scale: 1.05, translateY: -1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogin}
                  style={{ 
                    background: 'linear-gradient(135deg, #6366f1, #4f46e5)', 
                    color: '#fff', 
                    border: 'none', 
                    padding: '0.7rem 1.4rem', 
                    borderRadius: '12px', 
                    fontWeight: 800, 
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}
                >
                  ACCESO
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="layout-container" style={{ padding: '0 1rem', flex: 1, display: 'flex' }}>
        <div className="side-ad-container">
          <AdComponent adSlot="0000000001" adFormat="vertical" style={{ minHeight: '600px', width: '160px' }} />
          <AdComponent adSlot="0000000002" adFormat="rectangle" style={{ minHeight: '250px', width: '160px' }} />
        </div>

        <main className="layout-main" style={{ flex: 1, padding: '2rem 1rem' }}>
          {children}
        </main>

        <div className="side-ad-container">
          <AdComponent adSlot="0000000003" adFormat="vertical" style={{ minHeight: '600px', width: '160px' }} />
          <AdComponent adSlot="0000000004" adFormat="rectangle" style={{ minHeight: '250px', width: '160px' }} />
        </div>
      </div>

      {/* Modern Footer */}
      <footer style={{ 
        padding: '5rem 2rem 3rem', 
        background: 'rgba(15, 23, 42, 0.5)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h3 style={{ 
              fontSize: '1.8rem', 
              fontWeight: 800, 
              letterSpacing: '0.1em', 
              textTransform: 'uppercase',
              background: 'linear-gradient(to right, #6366f1, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block'
            }}>
              Más sobre PDFTOOLS
            </h3>
            <div style={{ 
              width: '60px', 
              height: '4px', 
              background: 'linear-gradient(to right, #6366f1, #ec4899)', 
              margin: '0.8rem auto 0',
              borderRadius: '2px',
              opacity: 0.6
            }}></div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            marginBottom: '4rem'
          }}>
            {/* Column 1: Contact */}
            <div style={{
              background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(236,72,153,0.05) 100%)',
              border: '1px solid rgba(236,72,153,0.2)',
              borderRadius: '16px',
              padding: '1.8rem'
            }}>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: '#ec4899', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800 }}>
                <Sparkles size={18} /> Empresa AR TECH
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: '#94a3b8' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(255,255,255,0.03)', padding: '0.6rem', borderRadius: '10px' }}>
                  <User size={16} color="#f59e0b" />
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#f59e0b' }}>CREADOR</div>
                    <div style={{ color: '#fff' }}>Allenmar Sierra</div>
                  </div>
                </div>
                <a href="mailto:Allenmarr22@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'inherit', textDecoration: 'none' }}>
                  <Mail size={16} /> Allenmarr22@gmail.com
                </a>
                <a href="https://wa.me/573022281647" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'inherit', textDecoration: 'none' }}>
                  <MessageCircle size={16} /> WhatsApp: +57 3022281647
                </a>
              </div>
            </div>

            {/* Column 2: Features */}
            <div style={{
              background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(59,130,246,0.05) 100%)',
              border: '1px solid rgba(59,130,246,0.2)',
              borderRadius: '16px',
              padding: '1.8rem'
            }}>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800 }}>
                <Layers size={18} /> Funciones
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem', color: '#94a3b8' }}>
                <p>• Convertir Word, Excel y PPT a PDF</p>
                <p>• Unir y organizar páginas PDF</p>
                <p>• Seguridad: Proteger y Desbloquear</p>
                <p>• Censura y firmas visuales</p>
              </div>
            </div>

            {/* Column 3: Help */}
            <div id="ayuda" style={{
              background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(16,185,129,0.05) 100%)',
              border: '1px solid rgba(16,185,129,0.2)',
              borderRadius: '16px',
              padding: '1.8rem'
            }}>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800 }}>
                <Shield size={18} /> {t('footer.help_title')}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.85rem', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <li>1. {t('footer.step1_desc')}</li>
                <li>2. {t('footer.step2_desc')}</li>
                <li>3. {t('footer.step3_desc')}</li>
                <li>4. {t('footer.step4_desc')}</li>
              </ul>
            </div>
          </div>

          <div style={{ textAlign: 'center', color: '#64748b', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', fontSize: '0.85rem' }}>
            <p>© {new Date().getFullYear()} PDFTOOLS — {t('footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
