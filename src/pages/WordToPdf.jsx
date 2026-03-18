import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { saveAs } from 'file-saver'
import DinoLoader from '../components/DinoLoader'
import AdComponent from '../components/AdComponent'
import Layout from '../components/Layout'

const CONVERT_API_SECRET = import.meta.env.VITE_CONVERT_API_SECRET

const WordToPdf = () => {
  const [file, setFile] = useState(null)
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles[0]) {
      setFile(acceptedFiles[0])
      setDone(false)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
    },
    multiple: false,
  })

  const convertToPdf = async () => {
    if (!file) return
    setIsConverting(true)
    setProgress(10)

    const reader = new FileReader()
    reader.readAsDataURL(file)

    reader.onload = async () => {
      setProgress(30)
      const base64Data = reader.result.split(',')[1]
      const ext = file.name.toLowerCase().endsWith('.doc') ? 'doc' : 'docx'
      const requestBody = {
        Parameters: [
          { Name: 'File', FileValue: { Name: file.name, Data: base64Data } },
          { Name: 'StoreFile', Value: true },
        ],
      }
      try {
        setProgress(50)
        const response = await axios.post(
          `https://v2.convertapi.com/convert/${ext}/to/pdf?Secret=${CONVERT_API_SECRET}`,
          requestBody
        )
        setProgress(85)
        if (response.data?.Files?.length > 0) {
          const fileUrl = response.data.Files[0].Url
          const originalName = file.name.replace(/\.[^/.]+$/, '')
          saveAs(fileUrl, `${originalName}.pdf`)
          setProgress(100)
          setDone(true)
        } else {
          throw new Error('No se recibió el PDF convertido')
        }
      } catch (apiError) {
        let errorMsg = apiError.message
        if (apiError.response?.data) errorMsg = JSON.stringify(apiError.response.data)
        alert(`Error: ${errorMsg}`)
      } finally {
        setTimeout(() => {
          setIsConverting(false)
          setProgress(0)
        }, 1500)
      }
    }

    reader.onerror = () => {
      alert('Error al leer el archivo.')
      setIsConverting(false)
      setProgress(0)
    }
  }

  return (
    <Layout>
      <div style={{ padding: '1rem 0' }}>
        <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>
          ← Todas las herramientas
        </Link>

        <section style={{ textAlign: 'center', margin: '2rem 0 3rem' }}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1rem' }}
          >
            Convertir Word a PDF
          </motion.h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Convierte tus documentos .doc y .docx a PDF profesional manteniendo el formato exacto.
          </p>
        </section>

        {/* Drop Zone */}
        <div
          className={`glass-card massive-dropzone ${isDragActive ? 'active' : ''}`}
          {...getRootProps()}
          style={{ maxWidth: '820px', margin: '0 auto 2rem', borderColor: isDragActive ? 'rgba(245,158,11,0.6)' : undefined }}
        >
          <input {...getInputProps()} />
          <AnimatePresence mode="wait">
            {!file && !isConverting ? (
              <motion.div key="dropzone" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  className="btn-massive"
                  style={{ pointerEvents: 'none', background: 'linear-gradient(135deg, #f59e0b, #f97316)', boxShadow: '0 10px 25px -5px rgba(245,158,11,0.5)' }}
                >
                  Seleccionar archivo Word
                </div>
                <p style={{ color: 'var(--text-muted)', marginTop: '2rem', fontSize: '1.1rem' }}>
                  Formatos aceptados: .docx y .doc — arrastra o haz clic
                </p>
              </motion.div>
            ) : isConverting ? (
              <motion.div key="converting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <DinoLoader progress={progress} color="#f59e0b" />
              </motion.div>
            ) : done ? (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>¡Conversión completada!</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Tu PDF ya se descargó.</p>
                <button
                  className="btn-massive"
                  style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem', background: 'linear-gradient(135deg, #f59e0b, #f97316)', boxShadow: '0 10px 25px -5px rgba(245,158,11,0.5)' }}
                  onClick={(e) => { e.stopPropagation(); setFile(null); setDone(false) }}
                >
                  Convertir otro archivo
                </button>
              </motion.div>
            ) : (
              <motion.div key="selected" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                style={{ textAlign: 'center' }}>
                <FileText size={64} color="#f59e0b" style={{ marginBottom: '1.5rem' }} />
                <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', wordBreak: 'break-all' }}>{file.name}</h3>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <button
                    className="btn-massive"
                    style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem', background: 'linear-gradient(135deg, #f59e0b, #f97316)', boxShadow: '0 10px 25px -5px rgba(245,158,11,0.5)' }}
                    onClick={(e) => { e.stopPropagation(); convertToPdf() }}
                  >
                    Convertir a PDF
                  </button>
                  <button
                    style={{ background: 'transparent', border: '2px solid var(--glass-border)', color: 'white', padding: '0.9rem 2rem', borderRadius: '14px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 600 }}
                    onClick={(e) => { e.stopPropagation(); setFile(null) }}
                  >
                    Elegir otro
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', marginTop: '2rem' }}>
          <AdComponent adSlot="0000000006" adFormat="auto" />
        </div>
      </div>
    </Layout>
  )
}

export default WordToPdf
