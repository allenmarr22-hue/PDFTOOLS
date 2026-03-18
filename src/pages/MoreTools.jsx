import React from 'react'
import ConvertPage from '../components/ConvertPage'

export const JpgToPdf = () => (
  <ConvertPage
    title="JPG a PDF"
    description="Convierte imágenes JPG, PNG o GIF a un PDF de alta calidad en segundos."
    fromExt="jpg"
    toExt="pdf"
    acceptedTypes={{ 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'], 'image/gif': ['.gif'] }}
    color="#f59e0b"
    gradient="linear-gradient(135deg, #f59e0b, #f97316)"
    shadow="rgba(245,158,11,0.5)"
    multipleFiles={true}
  />
)

export const PptToPdf = () => (
  <ConvertPage
    title="PowerPoint a PDF"
    description="Transforma tus presentaciones .pptx y .ppt a PDF manteniendo slides, imágenes y animaciones."
    fromExt="pptx"
    toExt="pdf"
    acceptedTypes={{
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/vnd.ms-powerpoint': ['.ppt'],
    }}
    color="#f97316"
    gradient="linear-gradient(135deg, #f97316, #ef4444)"
    shadow="rgba(249,115,22,0.5)"
  />
)

export const ExcelToPdf = () => (
  <ConvertPage
    title="Excel a PDF"
    description="Convierte tus hojas de cálculo .xlsx y .xls a PDF conservando el formato exacto de las tablas."
    fromExt="xlsx"
    toExt="pdf"
    acceptedTypes={{
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    }}
    color="#10b981"
    gradient="linear-gradient(135deg, #10b981, #059669)"
    shadow="rgba(16,185,129,0.5)"
  />
)

export const HtmlToPdf = () => (
  <ConvertPage
    title="HTML a PDF"
    description="Convierte páginas web o archivos HTML a PDF con el diseño y estilos preservados."
    fromExt="html"
    toExt="pdf"
    acceptedTypes={{ 'text/html': ['.html', '.htm'] }}
    color="#6366f1"
    gradient="linear-gradient(135deg, #6366f1, #8b5cf6)"
    shadow="rgba(99,102,241,0.5)"
  />
)

export const PdfToJpg = () => (
  <ConvertPage
    title="PDF a JPG"
    description="Extrae páginas de tu PDF y conviértelas a imágenes JPG de alta resolución."
    fromExt="pdf"
    toExt="jpg"
    acceptedTypes={{ 'application/pdf': ['.pdf'] }}
    color="#f59e0b"
    gradient="linear-gradient(135deg, #f59e0b, #f97316)"
    shadow="rgba(245,158,11,0.5)"
  />
)

export const PdfToPpt = () => (
  <ConvertPage
    title="PDF a PowerPoint"
    description="Convierte tu PDF a una presentación .pptx editable con el formato original preservado."
    fromExt="pdf"
    toExt="pptx"
    acceptedTypes={{ 'application/pdf': ['.pdf'] }}
    color="#f97316"
    gradient="linear-gradient(135deg, #f97316, #ef4444)"
    shadow="rgba(249,115,22,0.5)"
  />
)

export const PdfToExcel = () => (
  <ConvertPage
    title="PDF a Excel"
    description="Transforma tablas y datos de tu PDF a una hoja de cálculo .xlsx editable."
    fromExt="pdf"
    toExt="xlsx"
    acceptedTypes={{ 'application/pdf': ['.pdf'] }}
    color="#10b981"
    gradient="linear-gradient(135deg, #10b981, #059669)"
    shadow="rgba(16,185,129,0.5)"
  />
)

export const PdfToPdfA = () => (
  <ConvertPage
    title="PDF a PDF/A"
    description="Convierte tu PDF al formato PDF/A, estándar de archivado a largo plazo compatible con ISO."
    fromExt="pdf"
    toExt="pdfa"
    acceptedTypes={{ 'application/pdf': ['.pdf'] }}
    color="#8b5cf6"
    gradient="linear-gradient(135deg, #8b5cf6, #6366f1)"
    shadow="rgba(139,92,246,0.5)"
  />
)
