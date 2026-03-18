import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import { Layers, X, ArrowUp, ArrowDown } from 'lucide-react'
import { PDFDocument } from 'pdf-lib'
import { saveAs } from 'file-saver'
import DinoLoader from '../components/DinoLoader'

const MergePdf = () => {
  const { t } = useTranslation()
  const [files, setFiles] = useState([])
  const [isMerging, setIsMerging] = useState(false)
  const [done, setDone] = useState(false)

  const onDrop = (acceptedFiles) => {
    const pdfs = acceptedFiles.filter(f => f.type === 'application/pdf')
    setFiles(prev => [...prev, ...pdfs])
    setDone(false)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple: true,
  })

  const removeFile = (index, e) => {
    e.stopPropagation()
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  const moveUp = (index, e) => {
    e.stopPropagation()
    if (index === 0) return
    setFiles(prev => {
      const copy = [...prev]
      ;[copy[index - 1], copy[index]] = [copy[index], copy[index - 1]]
      return copy
    })
  }

  const moveDown = (index, e) => {
    e.stopPropagation()
    if (index === files.length - 1) return
    setFiles(prev => {
      const copy = [...prev]
      ;[copy[index + 1], copy[index]] = [copy[index], copy[index + 1]]
      return copy
    })
  }

  const mergePdfs = async () => {
    if (files.length < 2) {
      alert(t('merge.err_min'))
      return
    }
    setIsMerging(true)
    try {
      const mergedPdf = await PDFDocument.create()
      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer()
        const pdf = await PDFDocument.load(arrayBuffer)
        const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())
        pages.forEach(page => mergedPdf.addPage(page))
      }
      const pdfBytes = await mergedPdf.save()
      const blob = new Blob([pdfBytes], { type: 'application/pdf' })
      saveAs(blob, 'documento-unido.pdf')
      setDone(true)
    } catch (err) {
      alert(`${t('merge.err_merge')} ${err.message}`)
    } finally {
      setIsMerging(false)
    }
  }

  return (
    <div style={{ padding: '3rem 0' }}>
      <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>
        {t('convert.back')}
      </Link>

      <section style={{ textAlign: 'center', margin: '3rem 0 4rem' }}>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1rem' }}>
          {t('merge.title')}
        </motion.h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          {t('merge.subtitle')}
        </p>
      </section>

      {/* Drop zone */}
      <div
        className={`glass-card massive-dropzone ${isDragActive ? 'active' : ''}`}
        {...getRootProps()}
        style={{
          maxWidth: '820px', margin: '0 auto 2rem',
          borderColor: isDragActive ? 'rgba(99,102,241,0.6)' : undefined,
        }}
      >
        <input {...getInputProps()} />
        <Layers size={48} color="#6366f1" style={{ marginBottom: '1rem' }} />
        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.4rem' }}>{t('merge.dropzone_title')}</h3>
        <p style={{ color: 'var(--text-muted)' }}>{t('merge.dropzone_desc')}</p>
      </div>

      {/* File list */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            style={{ maxWidth: '900px', margin: '2rem auto 0' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {files.length} {t('merge.files_count')}
            </h3>
            {files.map((f, i) => (
              <motion.div key={`${f.name}-${i}`} layout
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass-card"
                style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem', marginBottom: '0.75rem' }}>
                <span style={{ color: '#6366f1', fontWeight: 700, fontSize: '1.2rem', minWidth: '2rem' }}>{i + 1}</span>
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{(f.size / 1024).toFixed(0)} KB</span>
                <button onClick={(e) => moveUp(i, e)} disabled={i === 0}
                  style={{ background: 'none', border: 'none', cursor: i === 0 ? 'not-allowed' : 'pointer', opacity: i === 0 ? 0.3 : 1, color: 'white' }}>
                  <ArrowUp size={18} />
                </button>
                <button onClick={(e) => moveDown(i, e)} disabled={i === files.length - 1}
                  style={{ background: 'none', border: 'none', cursor: i === files.length - 1 ? 'not-allowed' : 'pointer', opacity: i === files.length - 1 ? 0.3 : 1, color: 'white' }}>
                  <ArrowDown size={18} />
                </button>
                <button onClick={(e) => removeFile(i, e)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f43f5e' }}>
                  <X size={18} />
                </button>
              </motion.div>
            ))}

            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              {done ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{t('merge.ready_title')}</p>
                  <button className="btn-massive" style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem' }}
                    onClick={() => { setFiles([]); setDone(false); }}>
                    {t('merge.btn_merge_other')}
                  </button>
                </motion.div>
              ) : isMerging ? (
                <DinoLoader progress={80} message={t('merge.loading_msg')} />
              ) : (
                <button
                  className="btn-massive"
                  style={{ fontSize: '1.2rem', padding: '1rem 3rem', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 10px 25px -5px rgba(99,102,241,0.5)' }}
                  onClick={mergePdfs}
                >
                  {t('merge.btn_merge_now', { count: files.length })}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default MergePdf
