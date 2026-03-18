# 📄 PDFTOOLS — Ultra Suite PRO

> Una suite completa de herramientas PDF, gratuita y premium, construida con React + Vite y desplegada en Firebase Hosting.

[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Hosting-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

🌐 **Live Demo:** [https://pdftools-2b379.web.app](https://pdftools-2b379.web.app)

---

## 🚀 Características

### 🔄 Conversión de archivos
| Herramienta | Descripción |
|---|---|
| **PDF a Word** | Convierte PDFs a .docx con imágenes y formato preservado |
| **Word a PDF** | Convierte .doc/.docx a PDF profesional |
| **PDF a JPG** | Extrae páginas del PDF como imágenes JPG |
| **PDF a PPT** | Exporta PDFs a presentaciones PowerPoint |
| **PDF a Excel** | Convierte PDFs a hojas de cálculo .xlsx |
| **PDF a PDF/A** | Convierte a formato de archivo PDF/A |
| **JPG a PDF** | Une imágenes JPG en un PDF |
| **PPT a PDF** | Convierte presentaciones a PDF |
| **Excel a PDF** | Convierte hojas de cálculo a PDF |
| **HTML a PDF** | Convierte páginas web a PDF |

### 🔧 Herramientas de edición
| Herramienta | Descripción |
|---|---|
| **Unir PDF** | Combina múltiples PDFs en uno solo (drag & drop) |
| **Editar PDF** | Edita y reorganiza páginas de un PDF |
| **Comparar PDF** | Compara dos documentos PDF lado a lado |
| **Redactar PDF** | Oculta/tacha texto sensible en PDFs |

### 🔒 Seguridad
| Herramienta | Descripción |
|---|---|
| **Proteger PDF** | Añade contraseña de apertura a PDFs |
| **Desbloquear PDF** | Elimina protecciones de contraseña |
| **Firmar PDF** | Añade una firma de imagen a un PDF de forma interactiva |

---

## 🛠️ Stack Tecnológico

### Frontend
- **React 19** — Librería principal de UI
- **Vite 5** — Bundler ultra-rápido
- **Framer Motion** — Animaciones fluidas y micro-interacciones
- **React Router DOM 7** — Navegación SPA entre herramientas
- **Lucide React** — Iconografía moderna
- **React Dropzone** — Zonas de arrastre de archivos

### Procesamiento de PDF
- **pdfjs-dist (PDF.js)** — Renderización y lectura de PDFs en el browser
- **pdf-lib** — Manipulación de PDFs: añadir imágenes, firmas, contraseñas
- **@hello-pangea/dnd** — Drag & drop para reordenar páginas
- **ConvertAPI** — Conversiones en la nube (Word↔PDF, Excel, PPT, etc.)

### Backend / Infraestructura
- **Firebase Authentication** — Login con Google OAuth
- **Firebase Firestore** — Base de datos de usuarios y documentos
- **Firebase Realtime Database** — Datos en tiempo real
- **Firebase Hosting** — Alojamiento con CDN global y HTTPS automático

### Internacionalización
- **i18next + react-i18next** — Soporte para múltiples idiomas (Español, English, Português, Français, Italiano, Deutsch)

### Monetización
- **Google AdSense** — Anuncios integrados con banners horizontales, verticales y rectangulares
- **`ads.txt`** — Autorización de inventario para Google

---

## 🎨 Diseño & UX

- 🌑 **Dark Mode** nativo con fondo `#020617`
- ✨ **Glassmorphism** — Tarjetas translúcidas con `backdrop-filter: blur`
- 🦕 **DinoLoader** — Animación personalizada de dinosaurio durante conversiones
- 🎠 **Header animado** — Túnel de íconos de archivos en la barra de navegación
- 📱 **Responsive** — Adaptado para móvil, tablet y escritorio
- 🌈 **Gradientes animados** en el título principal

---

## ⚙️ Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables (ver `.env.example`):

```env
# Firebase
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_DATABASE_URL=

# ConvertAPI (para conversiones en la nube)
VITE_CONVERT_API_SECRET=

# Google AdSense
VITE_ADSENSE_CLIENT_ID=
```

> ⚠️ **NUNCA** subas el archivo `.env` a GitHub. Está incluido en el `.gitignore`.

---

## 🏃 Cómo correr localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/pdftools.git
cd pdftools

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales

# 4. Correr en modo desarrollo
npm run dev
```

---

## 🚢 Despliegue en Firebase Hosting

```bash
# 1. Build de producción
npm run build

# 2. Login a Firebase (solo la primera vez)
npx firebase login

# 3. Desplegar
npx firebase deploy
```

La app quedará disponible en `https://[tu-proyecto].web.app`

---

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Layout.jsx         # Header, footer, anuncios laterales y estructura
│   ├── ConvertPage.jsx    # Componente reutilizable para páginas de conversión
│   ├── AdComponent.jsx    # Componente de Google AdSense
│   ├── DinoLoader.jsx     # Animación de carga con dinosaurio
│   └── ScrollToTop.jsx    # Reset de scroll en navegación
├── context/
│   └── AuthContext.jsx    # Contexto de autenticación Firebase
├── pages/
│   ├── Home.jsx           # Página principal con hero y listado de herramientas
│   ├── PdfToWord.jsx      # PDF → Word
│   ├── WordToPdf.jsx      # Word → PDF
│   ├── MergePdf.jsx       # Unir PDFs
│   ├── EditPdf.jsx        # Editar PDF
│   ├── ComparePdf.jsx     # Comparar PDFs
│   ├── SignPdf.jsx        # Firmar PDF
│   ├── ProtectPdf.jsx     # Proteger PDF con contraseña
│   ├── UnlockPdf.jsx      # Desbloquear PDF
│   ├── RedactPdf.jsx      # Redactar/tachar contenido
│   └── MoreTools.jsx      # Más herramientas
├── firebase.js            # Configuración de Firebase (Auth, Firestore, DB, Storage)
├── i18n.js                # Configuración de internacionalización
├── App.jsx                # Rutas principales de la aplicación
├── main.jsx               # Punto de entrada de React
└── index.css              # Estilos globales, design system y utilidades responsive
```

---

## 🔐 Seguridad

- ✅ Todas las claves API se gestionan con **variables de entorno** (`import.meta.env.VITE_*`)
- ✅ El archivo `.env` está en `.gitignore`
- ✅ Firebase Security Rules configuradas para Firestore y Storage
- ✅ Solo usuarios autenticados pueden acceder a funciones premium
- ✅ Autenticación OAuth 2.0 con Google via Firebase Auth

---

## 🌍 Internacionalización (i18n)

La app soporta los siguientes idiomas con cambio dinámico sin recargar la página:

| Idioma | Código |
|---|---|
| Español | `es` |
| English | `en` |
| Português | `pt` |
| Français | `fr` |
| Italiano | `it` |
| Deutsch | `de` |

---

## 💰 Monetización

- **Google AdSense** integrado con ID `pub-5805489416222050`
- Banners en: sidebar izquierdo, sidebar derecho, pie de herramientas y Home
- Archivo `public/ads.txt` configurado para autorización de inventario

---

## 📜 Licencia

[ISC](https://opensource.org/licenses/ISC) — Libre para uso personal y comercial.

---

<div align="center">
  <b>Hecho con ❤️ por Allenmar · Powered by Antigravity AI</b>
</div>
