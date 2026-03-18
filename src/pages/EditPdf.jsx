import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import { Scissors, X, ArrowUp, ArrowDown, Download } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url'
import { PDFDocument } from 'pdf-lib'
import { saveAs } from 'file-saver'
import DinoLoader from '../components/DinoLoader'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const EditPdf = () => {
  const { t } = useTranslation()
  const [file, setFile] = useState(null)
  const [pages, setPages] = useState([]) // [{pageNum: 1, thumb: dataURL}, ...]
  const [isLoading, setIsLoading] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [done, setDone] = useState(false)

  const loadPdfPages = async (pdfFile) => {
    setIsLoading(true)
    setDone(false)
    try {
      const arrayBuffer = await pdfFile.arrayBuffer()
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise
      const thumbnails = []
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const viewport = page.getViewport({ scale: 0.4 })
        const canvas = document.createElement('canvas')
        canvas.width = viewport.width
        canvas.height = viewport.height
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
        thumbnails.push({ pageNum: i, thumb: canvas.toDataURL(), originalIndex: i - 1 })
      }
      setPages(thumbnails)
    } catch (err) {
      alert(`${t('edit.err_load')} ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const onDrop = useCallback((acceptedFiles) => {
    const pdf = acceptedFiles.find(f => f.type === 'application/pdf')
    if (pdf) {
      setFile(pdf)
      loadPdfPages(pdf)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false,
  })

  const deletePage = (index) => {
    setPages(prev => prev.filter((_, i) => i !== index))
  }

  const moveUp = (index) => {
    if (index === 0) return
    setPages(prev => {
      const copy = [...prev]
      ;[copy[index - 1], copy[index]] = [copy[index], copy[index - 1]]
      return copy
    })
  }

  const moveDown = (index) => {
    if (index === pages.length - 1) return
    setPages(prev => {
      const copy = [...prev]
      ;[copy[index + 1], copy[index]] = [copy[index], copy[index + 1]]
      return copy
    })
  }

  const saveEditedPdf = async () => {
    if (!file || pages.length === 0) return
    setIsProcessing(true)
    try {
      const arrayBuffer = await file.arrayBuffer()
      const srcPdf = await PDFDocument.load(arrayBuffer)
      const newPdf = await PDFDocument.create()
      // Copy pages in the new order
      const indices = pages.map(p => p.originalIndex)
      const copiedPages = await newPdf.copyPages(srcPdf, indices)
      copiedPages.forEach(page => newPdf.addPage(page))
      const pdfBytes = await newPdf.save()
      const blob = new Blob([pdfBytes], { type: 'application/pdf' })
      const originalName = file.name.replace(/\.[^/.]+$/, '')
      saveAs(blob, `${originalName}-editado.pdf`)
      setDone(true)
    } catch (err) {
      alert(`${t('edit.err_save')} ${err.message}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const reset = () => {
    setFile(null)
    setPages([])
    setDone(false)
  }

  return (
    <div style={{ padding: '3rem 0' }}>
      <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>
        {t('convert.back')}
      </Link>

      <section style={{ textAlign: 'center', margin: '3rem 0 4rem' }}>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1rem' }}>
          {t('edit.title')}
        </motion.h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          {t('edit.subtitle')}
        </p>
      </section>

      {/* Drop Zone */}
      {!file && (
        <div
          className={`glass-card massive-dropzone ${isDragActive ? 'active' : ''}`}
          {...getRootProps()}
          style={{
            maxWidth: '820px', margin: '0 auto 2rem',
            borderColor: isDragActive ? 'rgba(16,185,129,0.6)' : undefined,
          }}
        >
          <input {...getInputProps()} />
          <Scissors size={56} color="#10b981" style={{ marginBottom: '1.5rem' }} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{t('edit.dropzone_title')}</h3>
          <p style={{ color: 'var(--text-muted)' }}>{t('edit.dropzone_desc')}</p>
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div style={{ padding: '2rem 0' }}>
          <DinoLoader progress={40} message={t('edit.loading_msg')} />
        </div>
      )}

      {/* Page grid */}
      <AnimatePresence>
        {pages.length > 0 && !isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Info bar */}
            <div style={{ maxWidth: '1000px', margin: '0 auto 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-muted)' }}>{file?.name} — {pages.length} {t('edit.pages')}</span>
              <button
                style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'var(--text-muted)', padding: '0.4rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }}
                onClick={reset}>{t('edit.change_file')}</button>
            </div>

            {/* Pages list */}
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
              {pages.map((p, i) => (
                <motion.div key={`${p.originalIndex}-${i}`} layout
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="glass-card"
                  style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem 1.5rem', marginBottom: '0.75rem' }}>
                  {/* Thumbnail */}
                  <img src={p.thumb} alt={`${t('edit.page')} ${i + 1}`}
                    style={{ height: 90, width: 'auto', borderRadius: 6, border: '1px solid var(--glass-border)', objectFit: 'contain', background: '#fff' }} />
                  {/* Label */}
                  <span style={{ fontWeight: 600, fontSize: '1.1rem', minWidth: '6rem', color: '#10b981' }}>{t('edit.page')} {i + 1}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t('edit.original')} {p.pageNum}</span>
                  <div style={{ flex: 1 }} />
                  {/* Controls */}
                  <button onClick={() => moveUp(i)} disabled={i === 0}
                    style={{ background: 'none', border: 'none', cursor: i === 0 ? 'not-allowed' : 'pointer', opacity: i === 0 ? 0.3 : 1, color: 'white' }}>
                    <ArrowUp size={20} />
                  </button>
                  <button onClick={() => moveDown(i)} disabled={i === pages.length - 1}
                    style={{ background: 'none', border: 'none', cursor: i === pages.length - 1 ? 'not-allowed' : 'pointer', opacity: i === pages.length - 1 ? 0.3 : 1, color: 'white' }}>
                    <ArrowDown size={20} />
                  </button>
                  <button onClick={() => deletePage(i)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f43f5e' }}>
                    <X size={20} />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Save button */}
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              {done ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{t('edit.ready_title')}</p>
                  <button className="btn-massive" style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem', background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 10px 25px -5px rgba(16,185,129,0.5)' }}
                    onClick={reset}>
                    {t('edit.btn_edit_other')}
                  </button>
                </motion.div>
              ) : isProcessing ? (
                <DinoLoader progress={70} message={t('edit.processing_msg')} />
              ) : (
                <button
                  className="btn-massive"
                  style={{ fontSize: '1.2rem', padding: '1rem 3rem', background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 10px 25px -5px rgba(16,185,129,0.5)' }}
                  onClick={saveEditedPdf}
                  disabled={pages.length === 0}
                >
                  <Download size={20} style={{ marginRight: 8 }} />{t('edit.btn_save')}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default EditPdf
