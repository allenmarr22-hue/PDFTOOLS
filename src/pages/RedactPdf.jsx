import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import { FileX, Upload, ChevronLeft, ChevronRight, Download, Eraser } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url'
import { PDFDocument, rgb } from 'pdf-lib'
import { saveAs } from 'file-saver'
import DinoLoader from '../components/DinoLoader'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const RedactPdf = () => {
  const { t } = useTranslation()
  const [file, setFile] = useState(null)
  
  const [pdfDocProxy, setPdfDocProxy] = useState(null)
  const [numPages, setNumPages] = useState(0)
  const [activePage, setActivePage] = useState(1)
  
  const [isLoading, setIsLoading] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [done, setDone] = useState(false)
  
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  
  // Estado para el dibujo de censura
  const [isDrawing, setIsDrawing] = useState(false)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })
  const [currentRect, setCurrentRect] = useState(null)
  
  // Guardamos las censuras por página: { 1: [{x,y,w,h}], 2: [...] }
  const [redactionsMap, setRedactionsMap] = useState({})

  // Cargar PDF
  const loadPdf = async (pdfFile) => {
    setIsLoading(true)
    try {
      const arrayBuffer = await pdfFile.arrayBuffer()
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise
      setPdfDocProxy(pdf)
      setNumPages(pdf.numPages)
      setActivePage(1)
      setRedactionsMap({})
      renderPage(pdf, 1)
    } catch (err) {
      alert(`${t('redact.err_load')}: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const renderPage = async (pdf, pageNum) => {
    if (!canvasRef.current || !pdf) return
    const page = await pdf.getPage(pageNum)
    // Scale para visor
    const viewportInfo = page.getViewport({ scale: 1.0 })
    const scale = Math.min(800 / viewportInfo.width, 1.5)
    const viewport = page.getViewport({ scale })

    const canvas = canvasRef.current
    canvas.width = viewport.width
    canvas.height = viewport.height
    
    // Guardar dataset de dimensiones para cálculos posteriores
    canvas.dataset.originalWidth = viewportInfo.width
    canvas.dataset.originalHeight = viewportInfo.height
    canvas.dataset.scale = scale
    
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    await page.render({ canvasContext: ctx, viewport }).promise
  }

  useEffect(() => {
    if (pdfDocProxy) {
      renderPage(pdfDocProxy, activePage)
    }
  }, [activePage, pdfDocProxy])

  const onDropPdf = useCallback((acceptedFiles) => {
    const pdf = acceptedFiles[0]
    if (pdf) {
      setFile(pdf)
      loadPdf(pdf)
    }
  }, [])
  const { getRootProps: getPdfProps, getInputProps: getPdfInput, isDragActive: isPdfDrag } = useDropzone({
    onDrop: onDropPdf, accept: { 'application/pdf': ['.pdf'] }, multiple: false,
  })

  // ---- Manejo del Dibujo de Censuras ----
  const handleMouseDown = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setStartPos({ x, y })
    setCurrentRect({ x, y, w: 0, h: 0 })
    setIsDrawing(true)
  }

  const handleMouseMove = (e) => {
    if (!isDrawing || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setCurrentRect({
      x: Math.min(x, startPos.x),
      y: Math.min(y, startPos.y),
      w: Math.abs(x - startPos.x),
      h: Math.abs(y - startPos.y)
    })
  }

  const handleMouseUp = () => {
    if (!isDrawing) return
    setIsDrawing(false)
    if (currentRect && currentRect.w > 5 && currentRect.h > 5) {
      setRedactionsMap(prev => {
        const pageRedactions = prev[activePage] || []
        return {
          ...prev,
          [activePage]: [...pageRedactions, currentRect]
        }
      })
    }
    setCurrentRect(null)
  }

  const clearRedactionsOnActivePage = () => {
    setRedactionsMap(prev => ({
      ...prev,
      [activePage]: []
    }))
  }

  // Guardar PDF
  const saveRedactedPdf = async () => {
    if (!file) return

    // Obtenemos dimensiones antes de que desaparezca el canvas por isProcessing = true
    const canvas = canvasRef.current
    if (!canvas) return
    const domWidth = canvas.offsetWidth
    const domHeight = canvas.offsetHeight

    setIsProcessing(true)
    try {
      const arrayBuffer = await file.arrayBuffer()
      const pdfDoc = await PDFDocument.load(arrayBuffer)

      // Aplicar rectángulos por cada página
      for (const [pageNumStr, redactions] of Object.entries(redactionsMap)) {
        if (!redactions || redactions.length === 0) continue
        const pNum = parseInt(pageNumStr, 10)
        const page = pdfDoc.getPage(pNum - 1)
        const { width: pdfWidth, height: pdfHeight } = page.getSize()

        // Calcular proporciones DOM -> PDF
        const scaleX = pdfWidth / domWidth
        const scaleY = pdfHeight / domHeight

        for (const r of redactions) {
          const pdfX = r.x * scaleX
          // pdf-lib el eje Y es desde abajo. 
          // domY va desde arriba hacia abajo. domY_bottom = r.y + r.h
          const pdfY = pdfHeight - ((r.y + r.h) * scaleY)
          const pdfW = r.w * scaleX
          const pdfH = r.h * scaleY

          page.drawRectangle({
            x: pdfX,
            y: pdfY,
            width: pdfW,
            height: pdfH,
            color: rgb(0, 0, 0)
          })
        }
      }

      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: 'application/pdf' })
      const originalName = file.name.replace(/\.[^/.]+$/, '')
      saveAs(blob, `${originalName}_censurado.pdf`)
      setDone(true)
    } catch (err) {
      alert(`${t('redact.err_save')}: ${err.message}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const reset = () => {
    setFile(null)
    setPdfDocProxy(null)
    setRedactionsMap({})
    setDone(false)
  }

  const activeRedactions = redactionsMap[activePage] || []

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', marginBottom: '1.5rem', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
          <ChevronLeft size={16} /> {t('convert.back')}
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '1rem', borderRadius: '16px' }}>
            <FileX size={40} color="#3b82f6" />
          </div>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.3rem' }}>{t('redact.title')}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{t('redact.subtitle')}</p>
          </div>
        </div>
      </div>

      {!file && !done && (
        <div className={`glass-card massive-dropzone ${isPdfDrag ? 'active' : ''}`} {...getPdfProps()} style={{ minHeight: '350px', padding: '3rem 2rem', border: isPdfDrag ? '2px dashed #3b82f6' : '1px solid var(--glass-border)', textAlign: 'center' }}>
          <input {...getPdfInput()} />
          <Upload size={64} color="#3b82f6" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />
          <div className="btn-massive" style={{ background: '#3b82f6', pointerEvents: 'none' }}>
            {t('redact.dropzone_pdf')}
          </div>
          <p style={{ color: 'var(--text-muted)', marginTop: '1.5rem', fontSize: '1.1rem' }}>
            {t('convert.dropzone_drag')}
          </p>
        </div>
      )}

      {isLoading && (
        <div style={{ padding: '3rem 0', textAlign: 'center' }}>
          <DinoLoader progress={40} />
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Cargando PDF...</p>
        </div>
      )}

      {file && !done && !isLoading && !isProcessing && (
        <div style={{ display: 'flex', gap: '2rem', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Controles y Dropzone de Firma */}
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: '800px', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            
            {/* Paginación */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '12px' }}>
              <button disabled={activePage <= 1} onClick={() => setActivePage(p => p - 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: activePage <= 1 ? 'not-allowed' : 'pointer', opacity: activePage <= 1 ? 0.3 : 1 }}>
                <ChevronLeft size={24} />
              </button>
              <span style={{ fontWeight: 600 }}>Pág {activePage} de {numPages}</span>
              <button disabled={activePage >= numPages} onClick={() => setActivePage(p => p + 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: activePage >= numPages ? 'not-allowed' : 'pointer', opacity: activePage >= numPages ? 0.3 : 1 }}>
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Borrar censuras */}
            <button style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, opacity: activeRedactions.length === 0 ? 0.5 : 1, pointerEvents: activeRedactions.length === 0 ? 'none' : 'auto' }} onClick={clearRedactionsOnActivePage}>
              <Eraser size={18} /> Limpiar pág
            </button>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '-1rem' }}>
            Arrastra sobre el PDF para dibujar cajas negras.
          </p>

          {/* Visor PDF (Interactable para dibujar cajas) */}
          <div 
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ 
              position: 'relative', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)', 
              borderRadius: '8px', 
              overflow: 'hidden',
              background: '#fff',
              cursor: 'crosshair',
              userSelect: 'none' // Evitar selección de teexto
            }}
          >
            <canvas ref={canvasRef} style={{ display: 'block', maxWidth: '100%', height: 'auto' }} />
            
            {/* Dibujar rectángulos censurados de la página actual */}
            {activeRedactions.map((r, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  top: r.y,
                  left: r.x,
                  width: r.w,
                  height: r.h,
                  backgroundColor: '#000',
                  pointerEvents: 'none' // para que no interfieran
                }}
              />
            ))}

            {/* Rectángulo en proceso de dibujo */}
            {isDrawing && currentRect && (
              <div
                style={{
                  position: 'absolute',
                  top: currentRect.y,
                  left: currentRect.x,
                  width: currentRect.w,
                  height: currentRect.h,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  border: '1px solid #000',
                  pointerEvents: 'none'
                }}
              />
            )}
          </div>

          {/* Botón Guardar */}
          <div style={{ marginTop: '2rem' }}>
            <button 
              className="btn-massive" 
              style={{ background: '#3b82f6', opacity: Object.values(redactionsMap).flat().length === 0 ? 0.5 : 1, pointerEvents: Object.values(redactionsMap).flat().length === 0 ? 'none' : 'auto' }}
              onClick={saveRedactedPdf}
            >
              <Download size={20} style={{ marginRight: 8, display: 'inline-block', verticalAlign: 'middle' }} />
              <span style={{ verticalAlign: 'middle'}}>{t('redact.btn_save')}</span>
            </button>
          </div>
        </div>
      )}

      {isProcessing && (
        <div style={{ padding: '4rem 0', textAlign: 'center' }}>
          <DinoLoader progress={80} />
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Censurando y guardando documento...</p>
        </div>
      )}

      {done && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', paddingTop: '4rem' }}>
          <div style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>✅</div>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t('redact.ready_title')}</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>{t('convert.ready_desc')}</p>
          <button className="btn-massive" style={{ background: '#3b82f6' }} onClick={reset}>
            {t('convert.convert_another')}
          </button>
        </motion.div>
      )}

    </div>
  )
}

export default RedactPdf
