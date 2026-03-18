import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import { saveAs } from 'file-saver'
import DinoLoader from './DinoLoader'

const CONVERT_API_SECRET = import.meta.env.VITE_CONVERT_API_SECRET

/**
 * Componente genérico de conversión con ConvertAPI.
 * @param {string} title - Título de la herramienta
 * @param {string} description - Descripción
 * @param {string} fromExt - Extensión origen (pdf, docx, jpg, pptx, xlsx...)
 * @param {string} toExt - Extensión destino (pdf, docx, jpg, pptx, xlsx...)
 * @param {object} acceptedTypes - Objeto para react-dropzone accept
 * @param {string} color - Color principal (hex)
 * @param {string} gradient - Gradiente CSS del botón
 * @param {string} shadow - Color de sombra
 * @param {boolean} multipleFiles - Si acepta múltiples archivos (ej: JPGs a PDF)
 */
const ConvertPage = ({
  title,
  description,
  fromExt,
  toExt,
  acceptedTypes,
  color = '#ec4899',
  gradient = 'linear-gradient(135deg, #ec4899, #f43f5e)',
  shadow = 'rgba(236,72,153,0.5)',
  multipleFiles = false,
}) => {
  const { t } = useTranslation()
  const [files, setFiles] = useState([])
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFiles(multipleFiles ? acceptedFiles : [acceptedFiles[0]])
      setDone(false)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedTypes,
    multiple: multipleFiles,
  })

  const file = files[0]

  const convertFile = async (targetFile) => {
    const reader = new FileReader()
    reader.readAsDataURL(targetFile)
    return new Promise((resolve, reject) => {
      reader.onload = async () => {
        const base64Data = reader.result.split(',')[1]
        const requestBody = {
          Parameters: [
            { Name: 'File', FileValue: { Name: targetFile.name, Data: base64Data } },
            { Name: 'StoreFile', Value: true },
            { Name: 'OcrMode', Value: 'never' },
            { Name: 'Wysiwyg', Value: true },
            { Name: 'TableDetection', Value: true },
          ],
        }
        try {
          const response = await axios.post(
            `https://v2.convertapi.com/convert/${fromExt}/to/${toExt}?Secret=${CONVERT_API_SECRET}`,
            requestBody
          )
          if (response.data?.Files?.length > 0) {
            resolve(response.data.Files[0].Url)
          } else {
            reject(new Error(t('convert.err_no_file')))
          }
        } catch (err) {
          reject(err)
        }
      }
      reader.onerror = () => reject(new Error(t('convert.err_read')))
    })
  }

  const handleConvert = async () => {
    if (files.length === 0) return
    setIsConverting(true)
    setProgress(10)

    try {
      if (files.length === 1) {
        setProgress(40)
        const url = await convertFile(files[0])
        setProgress(90)
        const originalName = files[0].name.replace(/\.[^/.]+$/, '')
        saveAs(url, `${originalName}.${toExt}`)
      } else {
        // Múltiples archivos — descargar cada uno
        for (let i = 0; i < files.length; i++) {
          const url = await convertFile(files[i])
          const originalName = files[i].name.replace(/\.[^/.]+$/, '')
          saveAs(url, `${originalName}.${toExt}`)
          setProgress(Math.round(10 + ((i + 1) / files.length) * 80))
        }
      }
      setProgress(100)
      setDone(true)
    } catch (err) {
      let msg = err.message
      if (err.response?.data) msg = JSON.stringify(err.response.data)
      alert(`Error: ${msg}`)
    } finally {
      setTimeout(() => {
        setIsConverting(false)
        setProgress(0)
      }, 1500)
    }
  }

  return (
    <div style={{ padding: '3rem 0' }}>
      <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>
        {t('convert.back')}
      </Link>

      <section style={{ textAlign: 'center', margin: '3rem 0 4rem' }}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1rem' }}
        >
          {title}
        </motion.h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          {description}
        </p>
      </section>

      <div
        className={`glass-card massive-dropzone ${isDragActive ? 'active' : ''}`}
        {...getRootProps()}
        style={{ maxWidth: '820px', margin: '0 auto 2rem', borderColor: isDragActive ? color : undefined }}
      >
        <input {...getInputProps()} />
        <AnimatePresence mode="wait">
          {files.length === 0 && !isConverting ? (
            <motion.div key="drop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="btn-massive" style={{ pointerEvents: 'none', background: gradient, boxShadow: `0 10px 25px -5px ${shadow}` }}>
                {multipleFiles ? t('convert.dropzone_btn_multi') : t('convert.dropzone_btn_single')}
              </div>
              <p style={{ color: 'var(--text-muted)', marginTop: '2rem', fontSize: '1.1rem' }}>
                {t('convert.dropzone_drag')}
              </p>
            </motion.div>
          ) : isConverting ? (
            <motion.div key="converting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DinoLoader progress={progress} />
            </motion.div>
          ) : done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t('convert.ready_title')}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{t('convert.ready_desc')}</p>
              <button className="btn-massive"
                style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem', background: gradient, boxShadow: `0 10px 25px -5px ${shadow}` }}
                onClick={(e) => { e.stopPropagation(); setFiles([]); setDone(false) }}>
                {t('convert.convert_another')}
              </button>
            </motion.div>
          ) : (
            <motion.div key="selected" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              style={{ textAlign: 'center' }}>
              <FileText size={64} color={color} style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', wordBreak: 'break-all' }}>
                {files.length === 1 ? files[0].name : `${files.length} ${t('convert.selected_files')}`}
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                {files.length > 1 && files.map(f => f.name).join(', ')}
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn-massive"
                  style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem', background: gradient, boxShadow: `0 10px 25px -5px ${shadow}` }}
                  onClick={(e) => { e.stopPropagation(); handleConvert() }}>
                  {t('convert.convert_now')}
                </button>
                <button
                  style={{ background: 'transparent', border: '2px solid var(--glass-border)', color: 'white', padding: '0.9rem 2rem', borderRadius: '14px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 600 }}
                  onClick={(e) => { e.stopPropagation(); setFiles([]) }}>
                  {t('convert.choose_another')}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default ConvertPage
