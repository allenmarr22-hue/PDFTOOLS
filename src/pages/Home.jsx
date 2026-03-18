import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Layers, Scissors, FileOutput, Image, Monitor, Table, FileImage, Archive, Upload, ChevronDown, Unlock, Shield, PenTool, FileX, Split } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import { saveAs } from 'file-saver'
import DinoLoader from '../components/DinoLoader'
import AdComponent from '../components/AdComponent'

const CONVERT_API_SECRET = import.meta.env.VITE_CONVERT_API_SECRET
const AdPlaceholder = ({ adSlot, label = 'Anuncio' }) => (
  <div style={{ marginBottom: '1.5rem' }}>
    <AdComponent adSlot={adSlot} adFormat="horizontal" />
  </div>
)



// ─── Conversor rápido PDF → Word ─────────────────────────────────────────────
const HeroConverter = () => {
  const { t } = useTranslation()
  const [file, setFile] = useState(null)
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles[0]) { setFile(acceptedFiles[0]); setDone(false) }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': ['.pdf'] }, multiple: false,
  })

  const convertToWord = async () => {
    if (!file) return
    setIsConverting(true); setProgress(10)
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = async () => {
      setProgress(30)
      const base64Data = reader.result.split(',')[1]
      const requestBody = {
        Parameters: [
          { Name: 'File', FileValue: { Name: file.name, Data: base64Data } },
          { Name: 'StoreFile', Value: true },
          { Name: 'OcrMode', Value: 'never' },
          { Name: 'Wysiwyg', Value: true },
          { Name: 'TableDetection', Value: true },
        ],
      }
      try {
        setProgress(50)
        const response = await axios.post(
          `https://v2.convertapi.com/convert/pdf/to/docx?Secret=${CONVERT_API_SECRET}`,
          requestBody
        )
        setProgress(90)
        if (response.data?.Files?.length > 0) {
          const fileUrl = response.data.Files[0].Url
          const originalName = file.name.replace(/\.[^/.]+$/, '')
          saveAs(fileUrl, `${originalName}.docx`)
          setProgress(100); setDone(true)
        } else throw new Error(t('convert.err_no_file'))
      } catch (apiError) {
        let errorMsg = apiError.message
        if (apiError.response?.data) errorMsg = JSON.stringify(apiError.response.data)
        alert(`Error: ${errorMsg}`)
      } finally {
        setTimeout(() => { setIsConverting(false); setProgress(0) }, 1500)
      }
    }
    reader.onerror = () => { alert(t('home.err_read')); setIsConverting(false); setProgress(0) }
  }

  return (
    <div
      className={`glass-card massive-dropzone ${isDragActive ? 'active' : ''}`}
      {...getRootProps()}
      style={{ maxWidth: '820px', margin: '0 auto 2rem', minHeight: '260px', padding: '2.5rem 2rem' }}
    >
      <input {...getInputProps()} />
      <AnimatePresence mode="wait">
        {!file && !isConverting ? (
          <motion.div key="drop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Upload size={48} color="#6366f1" style={{ marginBottom: '1.5rem', opacity: 0.7 }} />
            <div className="btn-massive" style={{ pointerEvents: 'none' }}>
              {t('home.dropzone_btn')}
            </div>
            <p style={{ color: 'var(--text-muted)', marginTop: '1.5rem', fontSize: '1.1rem' }}>
              {t('home.dropzone_drag')}
            </p>
          </motion.div>
        ) : isConverting ? (
          <motion.div key="converting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <DinoLoader progress={progress} />
          </motion.div>
        ) : done ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>✅</div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{t('home.ready_title')}</h3>
            <button className="btn-massive" style={{ fontSize: '1rem', padding: '0.8rem 2rem' }}
              onClick={(e) => { e.stopPropagation(); setFile(null); setDone(false) }}>
              {t('home.convert_another')}
            </button>
          </motion.div>
        ) : (
          <motion.div key="selected" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            style={{ textAlign: 'center' }}>
            <FileText size={56} color="#ec4899" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', wordBreak: 'break-all' }}>{file.name}</h3>
            <div className="btn-action-group" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn-massive" style={{ fontSize: '1rem', padding: '0.9rem 2.2rem' }}
                onClick={(e) => { e.stopPropagation(); convertToWord() }}>
                {t('home.convert_btn')}
              </button>
              <button style={{ background: 'transparent', border: '2px solid var(--glass-border)', color: 'white', padding: '0.9rem 1.5rem', borderRadius: '14px', fontSize: '1rem', cursor: 'pointer', fontWeight: 600 }}
                onClick={(e) => { e.stopPropagation(); setFile(null) }}>
                {t('home.choose_another')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const ToolLink = ({ tool, delay }) => (
  <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay }}>
    <Link to={tool.href} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div
        className="glass-card"
        style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.9rem 1.3rem', cursor: 'pointer', transition: 'transform 0.2s, background 0.2s' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(5px)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = '' }}
      >
        <div style={{ minWidth: 40 }}>{tool.icon}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.97rem', marginBottom: '0.15rem' }}>{tool.title}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.4 }}>{tool.description}</div>
        </div>
        <div style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>→</div>
      </div>
    </Link>
  </motion.div>
)

// ─── Página principal ────────────────────────────────────────────────────────
const Home = () => {
  const { t } = useTranslation()

  const toPdfTools = [
    { title: t('tools.jpg_to_pdf'), description: t('descriptions.jpg_to_pdf'), icon: <Image size={32} color="#f59e0b" />, href: '/jpg-a-pdf' },
    { title: t('tools.word_to_pdf'), description: t('descriptions.word_to_pdf'), icon: <FileText size={32} color="#3b82f6" />, href: '/word-a-pdf' },
    { title: t('tools.ppt_to_pdf'), description: t('descriptions.ppt_to_pdf'), icon: <Monitor size={32} color="#f97316" />, href: '/ppt-a-pdf' },
    { title: t('tools.excel_to_pdf'), description: t('descriptions.excel_to_pdf'), icon: <Table size={32} color="#10b981" />, href: '/excel-a-pdf' },
    { title: t('tools.html_to_pdf'), description: t('descriptions.html_to_pdf'), icon: <Monitor size={32} color="#6366f1" />, href: '/html-a-pdf' },
  ]
  const fromPdfTools = [
    { title: t('tools.pdf_to_jpg'), description: t('descriptions.pdf_to_jpg'), icon: <FileImage size={32} color="#f59e0b" />, href: '/pdf-a-jpg' },
    { title: t('tools.pdf_to_word'), description: t('descriptions.pdf_to_word'), icon: <FileText size={32} color="#ec4899" />, href: '/pdf-a-word' },
    { title: t('tools.pdf_to_ppt'), description: t('descriptions.pdf_to_ppt'), icon: <Monitor size={32} color="#f97316" />, href: '/pdf-a-ppt' },
    { title: t('tools.pdf_to_excel'), description: t('descriptions.pdf_to_excel'), icon: <Table size={32} color="#10b981" />, href: '/pdf-a-excel' },
    { title: t('tools.pdf_to_pdfa'), description: t('descriptions.pdf_to_pdfa'), icon: <Archive size={32} color="#8b5cf6" />, href: '/pdf-a-pdfa' },
  ]
  const otherTools = [
    { title: t('tools.merge_pdf'), description: t('descriptions.merge_pdf'), icon: <Layers size={32} color="#6366f1" />, href: '/unir-pdf' },
    { title: t('tools.edit_pdf'), description: t('descriptions.edit_pdf'), icon: <Scissors size={32} color="#10b981" />, href: '/editar-pdf' },
  ]
  const securityTools = [
    { title: t('tools.unlock_pdf'), description: t('descriptions.unlock_pdf'), icon: <Unlock size={32} color="#3b82f6" />, href: '/desbloquear-pdf' },
    { title: t('tools.protect_pdf'), description: t('descriptions.protect_pdf'), icon: <Shield size={32} color="#3b82f6" />, href: '/proteger-pdf' },
    { title: t('tools.sign_pdf'), description: t('descriptions.sign_pdf'), icon: <PenTool size={32} color="#3b82f6" />, href: '/firmar-pdf' },
    { title: t('tools.redact_pdf'), description: t('descriptions.redact_pdf'), icon: <FileX size={32} color="#3b82f6" />, href: '/censurar-pdf' },
    { title: t('tools.compare_pdf'), description: t('descriptions.compare_pdf'), icon: <Split size={32} color="#3b82f6" />, href: '/comparar-pdf' },
  ]

  return (
    <div>
      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '2rem 0 1.5rem' }}>
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="animated-title"
          style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '1rem' }}
        >
          {t('home.title')}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '580px', margin: '0 auto 2.5rem' }}
        >
          {t('home.subtitle')}
        </motion.p>
        <HeroConverter />
      </section>

      {/* Separador llamativo hacia abajo */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{ textAlign: 'center', marginBottom: '2.5rem' }}
      id="mas-herramientas"
    >
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.8rem',
        background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(236,72,153,0.15))',
        border: '1px solid rgba(99,102,241,0.4)',
        borderRadius: 999,
        padding: '0.7rem 2rem',
        cursor: 'default',
      }}>
        <span style={{ fontSize: '1.2rem' }}>⚡</span>
        <span style={{ fontWeight: 700, fontSize: '1rem' }}>
          {t('home.more_tools')}
        </span>
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>
          <ChevronDown size={18} color="#6366f1" />
        </motion.span>
      </div>
    </motion.div>

      {/* Dos columnas de herramientas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
        <div>
          <p style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#6366f1', marginBottom: '1rem', paddingLeft: '0.3rem' }}>
            {t('home.group_to_pdf')}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {toPdfTools.map((tInfo, i) => <ToolLink key={tInfo.href} tool={tInfo} delay={i * 0.06} />)}
          </div>
        </div>
        <div>
          <p style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#ec4899', marginBottom: '1rem', paddingLeft: '0.3rem' }}>
            {t('home.group_from_pdf')}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {fromPdfTools.map((tInfo, i) => <ToolLink key={tInfo.href} tool={tInfo} delay={i * 0.06} />)}
          </div>
        </div>
      </div>

      {/* Seguridad PDF */}
      <div style={{ marginBottom: '4rem' }}>
        <p style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#3b82f6', marginBottom: '1rem', paddingLeft: '0.3rem' }}>
          {t('home.group_security')}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          columnGap: '2.5rem',
          rowGap: '0.6rem'
        }}>
          {securityTools.map((tInfo, i) => <ToolLink key={tInfo.href} tool={tInfo} delay={i * 0.06} />)}
        </div>
      </div>

      {/* Organizar PDF */}
      <div style={{ marginBottom: '4rem' }}>
        <p style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#10b981', marginBottom: '1rem', paddingLeft: '0.3rem' }}>
          {t('home.group_organize')}
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          columnGap: '2.5rem',
          rowGap: '0.6rem'
        }}>
          {otherTools.map((tInfo, i) => <ToolLink key={tInfo.href} tool={tInfo} delay={i * 0.06} />)}
        </div>
      </div>

      <AdPlaceholder adSlot="0000000005" />
    </div>
  )
}

export default Home
