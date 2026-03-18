import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, FileText, Upload, ChevronLeft } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import { saveAs } from 'file-saver'
import DinoLoader from '../components/DinoLoader'

const CONVERT_API_SECRET = import.meta.env.VITE_CONVERT_API_SECRET

const ProtectPdf = () => {
  const { t } = useTranslation()
  const [file, setFile] = useState(null)
  const [password, setPassword] = useState('')
  const [repeatPassword, setRepeatPassword] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles[0]) {
      setFile(acceptedFiles[0])
      setDone(false)
      setErrorMsg('')
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': ['.pdf'] }, multiple: false,
  })

  // ConvertAPI requires an OwnerPassword if UserPassword is provided.
  // We'll set the owner password to the same as the user password so the user has full access.
  const processProtect = async () => {
    if (!file) return

    if (!password) {
      setErrorMsg(t('protect.err_empty'))
      return
    }

    if (password !== repeatPassword) {
      setErrorMsg(t('protect.err_mismatch'))
      return
    }

    setIsProcessing(true)
    setProgress(10)
    setErrorMsg('')
    
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = async () => {
      setProgress(30)
      const base64Data = reader.result.split(',')[1]
      const requestBody = {
        Parameters: [
          { Name: 'File', FileValue: { Name: file.name, Data: base64Data } },
          { Name: 'StoreFile', Value: true },
          { Name: 'UserPassword', Value: password },
          { Name: 'OwnerPassword', Value: password }
        ]
      }
      
      try {
        setProgress(50)
        // ConvertAPI encrypt endpoint
        const response = await axios.post(
          `https://v2.convertapi.com/convert/pdf/to/encrypt?Secret=${CONVERT_API_SECRET}`,
          requestBody
        )
        
        setProgress(90)
        if (response.data?.Files?.length > 0) {
          const fileUrl = response.data.Files[0].Url
          const originalName = file.name.replace(/\.[^/.]+$/, '')
          saveAs(fileUrl, `${originalName}_protected.pdf`)
          setProgress(100)
          setDone(true)
        } else {
          throw new Error(t('convert.err_no_file'))
        }
      } catch (apiError) {
        let errMsg = "Error encrypting the file."
        if (apiError.response?.data?.Message) {
            errMsg = apiError.response.data.Message
        }
        setErrorMsg(`Error: ${errMsg}`)
      } finally {
        setTimeout(() => { setIsProcessing(false); setProgress(0) }, 1000)
      }
    }
    reader.onerror = () => { 
      setErrorMsg(t('home.err_read'))
      setIsProcessing(false)
      setProgress(0) 
    }
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', marginBottom: '1.5rem', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
          <ChevronLeft size={16} /> {t('convert.back')}
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '1rem', borderRadius: '16px' }}>
            <Shield size={40} color="#3b82f6" />
          </div>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.3rem' }}>{t('protect.title')}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{t('protect.subtitle')}</p>
          </div>
        </div>
      </div>

      <div className={`glass-card massive-dropzone ${isDragActive ? 'active' : ''}`} {...(!file && getRootProps())} style={{ minHeight: '350px', padding: '3rem 2rem', border: isDragActive ? '2px dashed #10b981' : '1px solid var(--glass-border)' }}>
        {!file && <input {...getInputProps()} />}
        <AnimatePresence mode="wait">
          {!file && !isProcessing ? (
            <motion.div key="drop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <Upload size={64} color="#3b82f6" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />
              <div className="btn-massive" style={{ pointerEvents: 'none', background: '#3b82f6', color: 'white' }}>
                {t('convert.dropzone_btn_single')}
              </div>
              <p style={{ color: 'var(--text-muted)', marginTop: '1.5rem', fontSize: '1.1rem' }}>
                {t('convert.dropzone_drag')}
              </p>
            </motion.div>
          ) : isProcessing ? (
            <motion.div key="converting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DinoLoader progress={progress} />
            </motion.div>
          ) : done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', paddingTop: '2rem' }}>
              <div style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>✅</div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t('convert.ready_title')}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>{t('convert.ready_desc')}</p>
              <button className="btn-massive" style={{ background: '#3b82f6' }} onClick={() => { setFile(null); setDone(false); setPassword(''); setRepeatPassword(''); setErrorMsg('') }}>
                {t('convert.convert_another')}
              </button>
            </motion.div>
          ) : (
            <motion.div key="selected" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', paddingTop: '1rem' }}>
              <FileText size={72} color="#3b82f6" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', wordBreak: 'break-all', maxWidth: '80%', margin: '0 auto 2rem' }}>{file.name}</h3>
              
              <div style={{ maxWidth: '400px', margin: '0 auto 2rem' }}>
                <input 
                  type="password" 
                  autoComplete="new-password"
                  placeholder={t('protect.enter_password')}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{
                    width: '100%', padding: '1rem 1.5rem', fontSize: '1.1rem',
                    borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(0,0,0,0.2)', color: 'white',
                    outline: 'none', textAlign: 'center', marginBottom: '1rem'
                  }}
                />
                <input 
                  type="password" 
                  autoComplete="new-password"
                  placeholder={t('protect.enter_password_repeat')}
                  value={repeatPassword}
                  onChange={e => setRepeatPassword(e.target.value)}
                  style={{
                    width: '100%', padding: '1rem 1.5rem', fontSize: '1.1rem',
                    borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(0,0,0,0.2)', color: 'white',
                    outline: 'none', textAlign: 'center', marginBottom: '1rem'
                  }}
                />
                {errorMsg && (
                  <div style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '1rem', padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>
                    {errorMsg}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn-massive" style={{ background: '#3b82f6', padding: '1rem 2.8rem' }} onClick={processProtect}>
                  {t('protect.btn_protect')}
                </button>
                <button style={{ background: 'transparent', border: '2px solid var(--glass-border)', color: 'white', padding: '1rem 1.8rem', borderRadius: '16px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'} onClick={() => { setFile(null); setPassword(''); setRepeatPassword(''); setErrorMsg('') }}>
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

export default ProtectPdf
