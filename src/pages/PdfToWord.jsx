import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import { saveAs } from 'file-saver'
import DinoLoader from '../components/DinoLoader'

const CONVERT_API_SECRET = import.meta.env.VITE_CONVERT_API_SECRET

const PdfToWord = () => {
  const { t } = useTranslation()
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
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false,
  })

  const convertToWord = async () => {
    if (!file) return
    setIsConverting(true)
    setProgress(10)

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
        setProgress(85)
        if (response.data?.Files?.length > 0) {
          const fileUrl = response.data.Files[0].Url
          const originalName = file.name.replace(/\.[^/.]+$/, '')
          saveAs(fileUrl, `${originalName}.docx`)
          setProgress(100)
          setDone(true)
        } else {
          throw new Error(t('convert.err_no_file'))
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
      alert(t('pdf2word.err_read'))
      setIsConverting(false)
      setProgress(0)
    }
  }

  return (
    <div style={{ padding: '3rem 0' }}>
      {/* Back link */}
      <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>
        {t('convert.back')}
      </Link>

      <section style={{ textAlign: 'center', margin: '3rem 0 4rem' }}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1rem' }}
        >
          {t('pdf2word.title')}
        </motion.h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          {t('pdf2word.subtitle')}
        </p>
      </section>

      {/* Drop Zone */}
      <div
        className={`glass-card massive-dropzone ${isDragActive ? 'active' : ''}`}
        {...getRootProps()}
        style={{ maxWidth: '820px', margin: '0 auto 2rem' }}
      >
        <input {...getInputProps()} />
        <AnimatePresence mode="wait">
          {!file && !isConverting ? (
            <motion.div key="dropzone" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="btn-massive" style={{ pointerEvents: 'none' }}>
                {t('pdf2word.dropzone_btn')}
              </div>
              <p style={{ color: 'var(--text-muted)', marginTop: '2rem', fontSize: '1.1rem' }}>{t('pdf2word.dropzone_drag')}</p>
            </motion.div>
          ) : isConverting ? (
            <motion.div key="converting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DinoLoader progress={progress} />
            </motion.div>
          ) : done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t('pdf2word.ready_title')}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{t('pdf2word.ready_desc')}</p>
              <button className="btn-massive" style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem' }}
                onClick={(e) => { e.stopPropagation(); setFile(null); setDone(false); }}>
                {t('pdf2word.convert_another')}
              </button>
            </motion.div>
          ) : (
            <motion.div key="selected" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              style={{ textAlign: 'center' }}>
              <FileText size={64} color="#ec4899" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', wordBreak: 'break-all' }}>{file.name}</h3>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn-massive" style={{ fontSize: '1.1rem', padding: '0.9rem 2.5rem' }}
                  onClick={(e) => { e.stopPropagation(); convertToWord(); }}>
                  {t('pdf2word.convert_now')}
                </button>
                <button
                  style={{ background: 'transparent', border: '2px solid var(--glass-border)', color: 'white', padding: '0.9rem 2rem', borderRadius: '14px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 600 }}
                  onClick={(e) => { e.stopPropagation(); setFile(null); }}>
                  {t('pdf2word.choose_another')}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default PdfToWord
