import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import { Split, Upload, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url'
import DinoLoader from '../components/DinoLoader'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const ComparePdf = () => {
  const { t } = useTranslation()
  const [file1, setFile1] = useState(null)
  const [file2, setFile2] = useState(null)
  
  const [pdfProxy1, setPdfProxy1] = useState(null)
  const [pdfProxy2, setPdfProxy2] = useState(null)
  
  const [numPages, setNumPages] = useState(0)
  const [activePage, setActivePage] = useState(1)
  
  const [isLoading, setIsLoading] = useState(false)
  
  const canvasRef1 = useRef(null)
  const canvasRef2 = useRef(null)

  const loadPdf = async (pdfFile, setProxyFunc) => {
    try {
      const arrayBuffer = await pdfFile.arrayBuffer()
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise
      setProxyFunc(pdf)
      return pdf
    } catch (err) {
      alert(`${t('compare.err_load')}: ${err.message}`)
      return null
    }
  }

  // Effect para renderizar cuando se cambia la página o se cargan los PDFs
  useEffect(() => {
    const renderPage = async (pdf, canvasRef, pageNum) => {
      if (!canvasRef.current || !pdf) return
      
      // Si la página solicitada es mayor que las páginas del PDF, limpiamos el canvas
      if (pageNum > pdf.numPages) {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        return
      }

      const page = await pdf.getPage(pageNum)
      const viewportInfo = page.getViewport({ scale: 1.0 })
      const scale = Math.min(600 / viewportInfo.width, 1.2)
      const viewport = page.getViewport({ scale })

      const canvas = canvasRef.current
      canvas.width = viewport.width
      canvas.height = viewport.height
      
      const ctx = canvas.getContext('2d')
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      await page.render({ canvasContext: ctx, viewport }).promise
    }

    if (pdfProxy1) renderPage(pdfProxy1, canvasRef1, activePage)
    if (pdfProxy2) renderPage(pdfProxy2, canvasRef2, activePage)
    
  }, [activePage, pdfProxy1, pdfProxy2])

  // Recalcular numPages máximo
  useEffect(() => {
    const maxPages = Math.max(
      pdfProxy1 ? pdfProxy1.numPages : 0,
      pdfProxy2 ? pdfProxy2.numPages : 0
    )
    setNumPages(maxPages)
    if (activePage > maxPages && maxPages > 0) {
      setActivePage(1)
    }
  }, [pdfProxy1, pdfProxy2]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleDrop1 = useCallback(async (acceptedFiles) => {
    const pdf = acceptedFiles[0]
    if (pdf) {
      setFile1(pdf)
      setIsLoading(true)
      await loadPdf(pdf, setPdfProxy1)
      setIsLoading(false)
    }
  }, [])
  const { getRootProps: getProps1, getInputProps: getInput1, isDragActive: isDrag1 } = useDropzone({
    onDrop: handleDrop1, accept: { 'application/pdf': ['.pdf'] }, multiple: false,
  })

  const handleDrop2 = useCallback(async (acceptedFiles) => {
    const pdf = acceptedFiles[0]
    if (pdf) {
      setFile2(pdf)
      setIsLoading(true)
      await loadPdf(pdf, setPdfProxy2)
      setIsLoading(false)
    }
  }, [])
  const { getRootProps: getProps2, getInputProps: getInput2, isDragActive: isDrag2 } = useDropzone({
    onDrop: handleDrop2, accept: { 'application/pdf': ['.pdf'] }, multiple: false,
  })

  const reset = () => {
    setFile1(null)
    setFile2(null)
    setPdfProxy1(null)
    setPdfProxy2(null)
    setActivePage(1)
    setNumPages(0)
  }

  const bothLoaded = file1 && file2

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', marginBottom: '1.5rem', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
          <ChevronLeft size={16} /> {t('convert.back')}
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '1rem', borderRadius: '16px' }}>
            <Split size={40} color="#3b82f6" />
          </div>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.3rem' }}>{t('compare.title')}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{t('compare.subtitle')}</p>
          </div>
        </div>
      </div>

      {!bothLoaded && !isLoading && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          
          {/* PDF 1 Dropzone */}
          <div className={`glass-card massive-dropzone ${isDrag1 ? 'active' : ''}`} {...(!file1 ? getProps1() : {})} style={{ minHeight: '350px', padding: '3rem 2rem', border: file1 ? '2px solid #3b82f6' : isDrag1 ? '2px dashed #3b82f6' : '1px solid var(--glass-border)', textAlign: 'center' }}>
            {!file1 && <input {...getInput1()} />}
            {file1 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📄</div>
                <h3 style={{ fontSize: '1.3rem', color: '#3b82f6', wordBreak: 'break-all' }}>{file1.name}</h3>
                <p style={{ color: 'var(--text-muted)' }}>Cargado. Esperando al otro archivo...</p>
                <button style={{ marginTop: '1rem', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }} onClick={() => { setFile1(null); setPdfProxy1(null) }}>Quitar archivo</button>
              </div>
            ) : (
              <div style={{ pointerEvents: 'none' }}>
                <Upload size={64} color="#3b82f6" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />
                <div className="btn-massive" style={{ background: '#3b82f6', pointerEvents: 'none', display: 'inline-block' }}>
                  {t('compare.dropzone_pdf1')}
                </div>
              </div>
            )}
          </div>

          {/* PDF 2 Dropzone */}
          <div className={`glass-card massive-dropzone ${isDrag2 ? 'active' : ''}`} {...(!file2 ? getProps2() : {})} style={{ minHeight: '350px', padding: '3rem 2rem', border: file2 ? '2px solid #ec4899' : isDrag2 ? '2px dashed #ec4899' : '1px solid var(--glass-border)', textAlign: 'center' }}>
            {!file2 && <input {...getInput2()} />}
            {file2 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📄</div>
                <h3 style={{ fontSize: '1.3rem', color: '#ec4899', wordBreak: 'break-all' }}>{file2.name}</h3>
                <p style={{ color: 'var(--text-muted)' }}>Cargado. Esperando al otro archivo...</p>
                <button style={{ marginTop: '1rem', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }} onClick={() => { setFile2(null); setPdfProxy2(null) }}>Quitar archivo</button>
              </div>
            ) : (
              <div style={{ pointerEvents: 'none' }}>
                <Upload size={64} color="#ec4899" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />
                <div className="btn-massive" style={{ background: '#ec4899', pointerEvents: 'none', display: 'inline-block' }}>
                  {t('compare.dropzone_pdf2')}
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {isLoading && (
        <div style={{ padding: '4rem 0', textAlign: 'center' }}>
          <DinoLoader progress={40} />
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Cargando documentos...</p>
        </div>
      )}

      {bothLoaded && !isLoading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Controles de Vista */}
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '1.5rem', alignItems: 'center' }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#3b82f6', maxWidth: '30%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{file1.name}</span>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.6rem 1.5rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
              <button disabled={activePage <= 1} onClick={() => setActivePage(p => p - 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: activePage <= 1 ? 'not-allowed' : 'pointer', opacity: activePage <= 1 ? 0.3 : 1 }}>
                <ChevronLeft size={24} />
              </button>
              <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>Página {activePage} de {Math.max(1, numPages)}</span>
              <button disabled={activePage >= numPages} onClick={() => setActivePage(p => p + 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: activePage >= numPages ? 'not-allowed' : 'pointer', opacity: activePage >= numPages ? 0.3 : 1 }}>
                <ChevronRight size={24} />
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#ec4899', maxWidth: '70%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{file2.name}</span>
              <button style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }} onClick={reset}>
                <RefreshCw size={18} /> Reiniciar
              </button>
            </div>
          </div>

          {/* Visores */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem', width: '100%' }}>
            {/* Visor 1 */}
            <div style={{ 
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)', 
                borderRadius: '8px', 
                overflow: 'hidden',
                background: '#fff',
                minHeight: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '4px solid #3b82f6',
                position: 'relative'
              }}>
                {pdfProxy1 && activePage <= pdfProxy1.numPages ? (
                  <canvas ref={canvasRef1} style={{ maxWidth: '100%', height: 'auto', display: 'block' }} />
                ) : (
                  <p style={{ color: '#aaa', fontSize: '1.5rem', fontWeight: 'bold' }}>Página no existe</p>
                )}
            </div>

            {/* Visor 2 */}
            <div style={{ 
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)', 
                borderRadius: '8px', 
                overflow: 'hidden',
                background: '#fff',
                minHeight: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '4px solid #ec4899',
                position: 'relative'
              }}>
                {pdfProxy2 && activePage <= pdfProxy2.numPages ? (
                  <canvas ref={canvasRef2} style={{ maxWidth: '100%', height: 'auto', display: 'block' }} />
                ) : (
                  <p style={{ color: '#aaa', fontSize: '1.5rem', fontWeight: 'bold' }}>Página no existe</p>
                )}
            </div>
          </div>
          
        </motion.div>
      )}

    </div>
  )
}

export default ComparePdf
