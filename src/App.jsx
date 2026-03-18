import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import PdfToWord from './pages/PdfToWord'
import MergePdf from './pages/MergePdf'
import EditPdf from './pages/EditPdf'
import WordToPdf from './pages/WordToPdf'
import { JpgToPdf, PptToPdf, ExcelToPdf, HtmlToPdf, PdfToJpg, PdfToPpt, PdfToExcel, PdfToPdfA } from './pages/MoreTools'
import UnlockPdf from './pages/UnlockPdf'
import ProtectPdf from './pages/ProtectPdf'
import SignPdf from './pages/SignPdf'
import RedactPdf from './pages/RedactPdf'
import ComparePdf from './pages/ComparePdf'
import ScrollToTop from './components/ScrollToTop'

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Convertir a PDF */}
          <Route path="/pdf-a-word" element={<PdfToWord />} />
          <Route path="/word-a-pdf" element={<WordToPdf />} />
          <Route path="/jpg-a-pdf" element={<JpgToPdf />} />
          <Route path="/ppt-a-pdf" element={<PptToPdf />} />
          <Route path="/excel-a-pdf" element={<ExcelToPdf />} />
          <Route path="/html-a-pdf" element={<HtmlToPdf />} />
          {/* Convertir desde PDF */}
          <Route path="/pdf-a-jpg" element={<PdfToJpg />} />
          <Route path="/pdf-a-ppt" element={<PdfToPpt />} />
          <Route path="/pdf-a-excel" element={<PdfToExcel />} />
          <Route path="/pdf-a-pdfa" element={<PdfToPdfA />} />
          {/* Organizar PDF */}
          <Route path="/unir-pdf" element={<MergePdf />} />
          <Route path="/editar-pdf" element={<EditPdf />} />
          {/* Seguridad PDF */}
          <Route path="/desbloquear-pdf" element={<UnlockPdf />} />
          <Route path="/proteger-pdf" element={<ProtectPdf />} />
          <Route path="/firmar-pdf" element={<SignPdf />} />
          <Route path="/censurar-pdf" element={<RedactPdf />} />
          <Route path="/comparar-pdf" element={<ComparePdf />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

