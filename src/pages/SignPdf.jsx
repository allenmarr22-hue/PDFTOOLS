import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import { PenTool, Upload, ChevronLeft, ChevronRight, X, Download } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url'
import { PDFDocument } from 'pdf-lib'
import { saveAs } from 'file-saver'
import AdComponent from '../components/AdComponent'
import DinoLoader from '../components/DinoLoader'
import Layout from '../components/Layout'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const SignPdf = () => {
  const { t } = useTranslation()
  const [file, setFile] = useState(null)
  const [sigFile, setSigFile] = useState(null)
  const [sigDataUrl, setSigDataUrl] = useState(null)
  
  const [pdfDocProxy, setPdfDocProxy] = useState(null)
  const [numPages, setNumPages] = useState(0)
  const [activePage, setActivePage] = useState(1)
  
  const [isLoading, setIsLoading] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [done, setDone] = useState(false)
  
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  
  // Posición e imagen de la firma (coordenadas DOM)
  const [sigPosition, setSigPosition] = useState({ x: 50, y: 50 })

  // Cargar páginas del PDF (renderizador visual solo para la actual)
  const loadPdf = async (pdfFile) => {
    setIsLoading(true)
    try {
      const arrayBuffer = await pdfFile.arrayBuffer()
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise
      setPdfDocProxy(pdf)
      setNumPages(pdf.numPages)
      setActivePage(1)
      renderPage(pdf, 1)
    } catch (err) {
      alert(`${t('sign.err_load')}: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const renderPage = async (pdf, pageNum) => {
    if (!canvasRef.current || !pdf) return
    const page = await pdf.getPage(pageNum)
    // Escala para ajustar la pantalla, limitando ancho a ~800px para previsión
    const viewportInfo = page.getViewport({ scale: 1.0 })
    const scale = Math.min(800 / viewportInfo.width, 1.5)
    const viewport = page.getViewport({ scale })

    const canvas = canvasRef.current
    canvas.width = viewport.width
    canvas.height = viewport.height
    
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    await page.render({ canvasContext: ctx, viewport }).promise
  }

  // Cambio de página visual
  useEffect(() => {
    if (pdfDocProxy) {
      renderPage(pdfDocProxy, activePage)
    }
  }, [activePage, pdfDocProxy])

  // Dropzone de PDF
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

  // Dropzone de Firma (Imagen)
  const onDropSig = useCallback((acceptedFiles) => {
    const imgFile = acceptedFiles[0]
    if (imgFile) {
      setSigFile(imgFile)
      const reader = new FileReader()
      reader.onload = (e) => setSigDataUrl(e.target.result)
      reader.readAsDataURL(imgFile)
      setSigPosition({ x: 50, y: 50 })
    }
  }, [])
  const { getRootProps: getSigProps, getInputProps: getSigInput, isDragActive: isSigDrag } = useDropzone({
    onDrop: onDropSig, accept: { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] }, multiple: false,
  })

  const saveSignedPdf = async () => {
    if (!file || !sigDataUrl) return
    setIsProcessing(true)
    try {
      // 1. Cargar el PDF real en pdf-lib
      const arrayBuffer = await file.arrayBuffer()
      const pdfDoc = await PDFDocument.load(arrayBuffer)
      
      // 2. Cargar la imagen de la firma
      const sigBytes = await sigFile.arrayBuffer()
      let sigImage;
      if (sigFile.type === 'image/png') {
        sigImage = await pdfDoc.embedPng(sigBytes)
      } else {
        sigImage = await pdfDoc.embedJpg(sigBytes)
      }

      // 3. Obtener dimensiones para calcular posición
      const page = pdfDoc.getPage(activePage - 1) // 0-indexed en pdf-lib
      const { width: pdfWidth, height: pdfHeight } = page.getSize()
      const canvas = canvasRef.current
      const domWidth = canvas.offsetWidth
      const domHeight = canvas.offsetHeight
      
      // Tamaño real de la imagen renderizada en pantalla
      const imgDomElement = document.getElementById('signature-img')
      const imgDomWidth = imgDomElement ? imgDomElement.offsetWidth : 150
      const imgDomHeight = imgDomElement ? imgDomElement.offsetHeight : 50

      // Proporciones DOM -> PDF
      const scaleX = pdfWidth / domWidth
      const scaleY = pdfHeight / domHeight

      // Dimensiones de la firma en el PDF
      const pdfSigWidth = imgDomWidth * scaleX
      const pdfSigHeight = imgDomHeight * scaleY

      // Coordenadas en el PDF (origen en pdf-lib es BOTTTOM-LEFT)
      const pdfX = sigPosition.x * scaleX
      const pdfY = pdfHeight - ((sigPosition.y + imgDomHeight) * scaleY)

      // 4. Dibujar la firma
      page.drawImage(sigImage, {
        x: pdfX,
        y: pdfY,
        width: pdfSigWidth,
        height: pdfSigHeight,
      })

      // 5. Guardar y descargar
      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: 'application/pdf' })
      const originalName = file.name.replace(/\.[^/.]+$/, '')
      saveAs(blob, `${originalName}_firmado.pdf`)
      setDone(true)
    } catch (err) {
      alert(`${t('sign.err_save')}: ${err.message}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const reset = () => {
    setFile(null)
    setSigFile(null)
    setSigDataUrl(null)
    setPdfDocProxy(null)
    setDone(false)
  }

  return (
    <Layout>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '1rem 1rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', marginBottom: '1.5rem', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
            <ChevronLeft size={16} /> {t('convert.back')}
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '1rem', borderRadius: '16px' }}>
              <PenTool size={40} color="#3b82f6" />
            </div>
            <div>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '0.3rem' }}>{t('sign.title')}</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{t('sign.subtitle')}</p>
            </div>
          </div>
        </div>

        {!file && !done && (
          <div className={`glass-card massive-dropzone ${isPdfDrag ? 'active' : ''}`} {...getPdfProps()} style={{ minHeight: '350px', padding: '3rem 2rem', border: isPdfDrag ? '2px dashed #3b82f6' : '1px solid var(--glass-border)', textAlign: 'center' }}>
            <input {...getPdfInput()} />
            <Upload size={64} color="#3b82f6" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />
            <div className="btn-massive" style={{ background: '#3b82f6', pointerEvents: 'none' }}>
              {t('sign.dropzone_pdf')}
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

              {/* Subir firma si no hay */}
              {!sigDataUrl ? (
                <div {...getSigProps()} style={{ border: isSigDrag ? '2px dashed #ec4899' : '1px solid #ec4899', padding: '0.6rem 1.2rem', borderRadius: '12px', cursor: 'pointer', background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899', fontWeight: 600 }}>
                  <input {...getSigInput()} />
                  {t('sign.dropzone_sig')}
                </div>
              ) : (
                <button style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.6rem 1.2rem', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }} onClick={() => setSigDataUrl(null)}>
                  <X size={18} /> Quitar firma
                </button>
              )}
            </div>

            {/* Visor PDF (Interactable) */}
            <div 
              ref={containerRef}
              style={{ 
                position: 'relative', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)', 
                borderRadius: '8px', 
                overflow: 'hidden',
                background: '#fff'
              }}
            >
              <canvas ref={canvasRef} style={{ display: 'block', maxWidth: '100%' }} />

              {/* Firma Movible */}
              {sigDataUrl && (
                <div
                  style={{
                    position: 'absolute',
                    top: sigPosition.y,
                    left: sigPosition.x,
                    cursor: 'move',
                    padding: '8px',
                    border: '1px dashed #3b82f6',
                    background: 'rgba(59,130,246,0.1)'
                  }}
                  onMouseDown={(e) => {
                    const startX = e.clientX - sigPosition.x
                    const startY = e.clientY - sigPosition.y
                    const onMouseMove = (moveEvent) => {
                      setSigPosition({
                        x: moveEvent.clientX - startX,
                        y: moveEvent.clientY - startY
                      })
                    }
                    const onMouseUp = () => {
                      document.removeEventListener('mousemove', onMouseMove)
                      document.removeEventListener('mouseup', onMouseUp)
                    }
                    document.addEventListener('mousemove', onMouseMove)
                    document.addEventListener('mouseup', onMouseUp)
                  }}
                >
                  <img id="signature-img" src={sigDataUrl} alt="Signature" style={{ maxWidth: '150px', display: 'block' }} draggable="false" />
                </div>
              )}
            </div>

            {/* Botón de Guardar */}
            <button
              className="btn-massive"
              onClick={saveSignedPdf}
              style={{ 
                background: sigDataUrl ? '#10b981' : '#64748b', 
                opacity: sigDataUrl ? 1 : 0.6,
                cursor: sigDataUrl ? 'pointer' : 'not-allowed',
                padding: '1rem 3rem',
                fontSize: '1.2rem'
              }}
              disabled={!sigDataUrl}
            >
              <Download size={20} style={{ marginRight: 8, display: 'inline-block', verticalAlign: 'middle' }} />
              <span style={{ verticalAlign: 'middle'}}>{t('sign.btn_save')}</span>
            </button>
          </div>
        )}

        {isProcessing && (
          <div style={{ padding: '4rem 0', textAlign: 'center' }}>
            <DinoLoader progress={80} />
            <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Firmando y guardando documento...</p>
          </div>
        )}

        {done && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', paddingTop: '4rem' }}>
            <div style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>✅</div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t('sign.ready_title')}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>{t('convert.ready_desc')}</p>
            <button className="btn-massive" style={{ background: '#3b82f6' }} onClick={reset}>
              {t('convert.convert_another')}
            </button>
          </motion.div>
        )}

        <div className="glass-card" style={{ marginTop: '2rem', padding: '2rem', textAlign: 'center' }}>
            <AdComponent adSlot="0000000007" adFormat="horizontal" />
        </div>
      </div>
    </Layout>
  )
}

export default SignPdf
