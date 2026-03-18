import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  es: {
    translation: {
      nav: { tools: "Herramientas", home: "Inicio", help: "Ayuda", security: "Seguridad", privacy: "Privacidad", contact: "Contacto" },
      footer: { tools_title: "Herramientas PDF", help_title: "¿Cómo usar las herramientas?", config_title: "Configuración", language_label: "Idioma de la plataforma", step1: "1. Selecciona tu herramienta:", step1_desc: "Elige entre convertir, unir o editar desde el menú principal.", step2: "2. Sube tus archivos:", step2_desc: "Arrastra y suelta tus documentos o haz clic para buscarlos en tu PC.", step3: "3. Proceso rápido:", step3_desc: "Nuestro sistema en la nube procesa tu archivo en segundos con calidad garantizada.", step4: "4. Descarga segura:", step4_desc: "Tu documento resultante se descargará automáticamente. Los archivos se eliminan de nuestros servidores para proteger tu privacidad.", copyright: "La suite PDF más rápida y segura.", disclaimer: "Tus archivos se procesan de forma segura y se eliminan automáticamente. No guardamos copias." },
      tools: {
        pdf_to_word: "PDF a Word", pdf_to_jpg: "PDF a JPG", merge_pdf: "Unir PDF", word_to_pdf: "Word a PDF", jpg_to_pdf: "JPG a PDF", edit_pdf: "Editar PDF", ppt_to_pdf: "PowerPoint a PDF", excel_to_pdf: "Excel a PDF", html_to_pdf: "HTML a PDF", pdf_to_ppt: "PDF a PowerPoint", pdf_to_excel: "PDF a Excel", pdf_to_pdfa: "PDF a PDF/A",
        unlock_pdf: "Desbloquear PDF", protect_pdf: "Proteger PDF", sign_pdf: "Firmar PDF", redact_pdf: "Censurar PDF", compare_pdf: "Comparar PDF"
      },
      home: {
        title: "Convierte PDF a Word",
        subtitle: "Conversión perfecta con imágenes, tablas y formato preservado. Potenciado por tecnología Cloud.",
        ads_top: "Espacio para Google Ads - Banner Superior",
        ads_mid: "Espacio para Publicidad - Google AdSense",
        more_tools: "Más herramientas para convertir a PDF",
        group_to_pdf: "↑ Convertir A PDF",
        group_from_pdf: "↓ Convertir Desde PDF",
        group_organize: "🔧 Organizar PDF",
        group_security: "🔒 Seguridad de PDF",
        dropzone_btn: "Seleccionar PDF",
        dropzone_drag: "o arrastra y suelta aquí",
        convert_btn: "Convertir a Word",
        choose_another: "Elegir otro",
        ready_title: "¡Tu Word está listo!",
        convert_another: "Convertir otro PDF",
        err_read: "Error al leer el archivo."
      },
      convert: {
        back: "← Todas las herramientas",
        dropzone_btn_single: "Seleccionar archivo",
        dropzone_btn_multi: "Seleccionar archivos",
        dropzone_drag: "o arrastra y suelta aquí",
        ready_title: "¡Conversión completada!",
        ready_desc: "Tu archivo ya se descargó.",
        convert_another: "Convertir otro",
        convert_now: "Convertir ahora",
        choose_another: "Elegir otro",
        selected_files: "archivos seleccionados",
        err_no_file: "No se recibió el archivo convertido",
        err_read: "Error al leer el archivo"
      },
      merge: {
        title: "Unir PDFs",
        subtitle: "Combina múltiples archivos PDF en uno. Ordénalos arrastrando o usando las flechas, luego únelos.",
        dropzone_title: "Arrastra PDFs aquí o haz clic",
        dropzone_desc: "Puedes agregar varios archivos a la vez",
        files_count: "archivo(s) — en este orden se unirán:",
        ready_title: "✅ ¡PDFs unidos y descargados!",
        btn_merge_other: "Unir otros PDFs",
        btn_merge_now: "Unir {count} PDFs",
        loading_msg: "Uniendo tus archivos PDF...",
        err_min: "Agrega al menos 2 archivos PDF para unir.",
        err_merge: "Error al unir los PDFs:"
      },
      edit: {
        title: "Editar Páginas PDF",
        subtitle: "Elimina páginas no deseadas o reordénalas. Verás una vista previa de cada página antes de guardar.",
        dropzone_title: "Seleccionar PDF para editar",
        dropzone_desc: "Haz clic o arrastra un PDF aquí",
        loading_msg: "Cargando páginas del PDF...",
        pages: "páginas",
        change_file: "Cambiar archivo",
        page: "Pág.",
        original: "Original:",
        ready_title: "✅ ¡PDF editado descargado!",
        btn_edit_other: "Editar otro PDF",
        btn_save: "Guardar PDF Editado",
        processing_msg: "Generando PDF editado...",
        err_load: "Error al cargar el PDF:",
        err_save: "Error al generar el PDF:"
      },
      unlock: {
        title: "Desbloquear PDF",
        subtitle: "Quita la contraseña de los PDF, eliminando la encriptación para poder usarlo libremente.",
        enter_password: "Ingresa la contraseña del PDF",
        btn_unlock: "Desbloquear PDF",
        err_password: "La contraseña es incorrecta o no se pudo desbloquear."
      },
      protect: {
        title: "Proteger PDF",
        subtitle: "Añade una contraseña para cifrar y proteger tu PDF contra el acceso no autorizado.",
        enter_password: "Nueva contraseña",
        enter_password_repeat: "Repita la contraseña",
        btn_protect: "Proteger PDF",
        err_mismatch: "Las contraseñas no coinciden.",
        err_empty: "La contraseña no puede estar vacía."
      },
      sign: {
        title: "Firmar PDF",
        subtitle: "Añade una firma a tu documento PDF. Sube una imagen de tu firma, arrástrala sobre el documento y guarda el resultado.",
        dropzone_pdf: "Seleccionar PDF a firmar",
        dropzone_sig: "Subir imagen de firma",
        btn_save: "Guardar PDF Firmado",
        ready_title: "✅ ¡PDF firmado descargado!",
        err_load: "Error al cargar la página del PDF",
        err_save: "Error al generar el PDF firmado"
      },
      redact: {
        title: "Censurar PDF",
        subtitle: "Oculta información confidencial dibujando rectángulos negros sobre el texto e imágenes de tu PDF.",
        dropzone_pdf: "Seleccionar PDF a censurar",
        btn_save: "Guardar PDF Censurado",
        ready_title: "✅ ¡PDF censurado descargado!",
        err_load: "Error al cargar la página del PDF",
        err_save: "Error al generar el PDF censurado"
      },
      compare: {
        title: "Comparar PDF",
        subtitle: "Sube dos documentos PDF y compáralos visualmente lado a lado para encontrar diferencias rápidamente.",
        dropzone_pdf1: "Seleccionar primer PDF",
        dropzone_pdf2: "Seleccionar segundo PDF",
        err_load: "Error al cargar los documentos PDF"
      },
      pdf2word: {
        title: "Convertir PDF a Word",
        subtitle: "Conversión con precisión total: imágenes, tablas y formato original preservados perfectamente.",
        dropzone_btn: "Seleccionar archivo PDF",
        dropzone_drag: "o arrastra y suelta aquí",
        ready_title: "¡Conversión completada!",
        ready_desc: "Tu archivo Word ya se descargó.",
        convert_another: "Convertir otro PDF",
        convert_now: "Convertir a Word",
        choose_another: "Elegir otro",
        err_read: "Error al leer el archivo PDF."
      },
      descriptions: {
        jpg_to_pdf: "Imágenes JPG, PNG o GIF a PDF de alta calidad.",
        word_to_pdf: "Documentos .doc y .docx a PDF con formato idéntico.",
        ppt_to_pdf: "Presentaciones .pptx a PDF con slides e imágenes.",
        excel_to_pdf: "Hojas de cálculo .xlsx a PDF con tablas exactas.",
        html_to_pdf: "Archivos HTML a PDF con estilos preservados.",
        pdf_to_jpg: "Extrae páginas del PDF a imágenes JPG.",
        pdf_to_word: "PDF a Word .docx con imágenes y tablas.",
        pdf_to_ppt: "PDF a presentación .pptx editable.",
        pdf_to_excel: "Tablas de PDF a hoja de cálculo .xlsx.",
        pdf_to_pdfa: "Convierte al estándar de archivado ISO PDF/A.",
        merge_pdf: "Combina múltiples PDFs en uno.",
        edit_pdf: "Borra o reordena páginas de tu PDF.",
        unlock_pdf: "Quita la contraseña de los PDF.",
        protect_pdf: "Añade contraseña a tus PDF.",
        sign_pdf: "Firma tus documentos PDF.",
        redact_pdf: "Oculta información confidencial.",
        compare_pdf: "Compara dos documentos PDF."
      }
    }
  },
  en: {
    translation: {
      nav: { tools: "Tools", home: "Home", help: "Help", security: "Security", privacy: "Privacy", contact: "Contact" },
      footer: { tools_title: "PDF Tools", help_title: "How to use the tools?", config_title: "Configuration", language_label: "Platform Language", step1: "1. Select your tool:", step1_desc: "Choose between converting, merging or editing from the main menu.", step2: "2. Upload your files:", step2_desc: "Drag and drop your documents or click to browse your PC.", step3: "3. Fast processing:", step3_desc: "Our cloud system processes your file in seconds with guaranteed quality.", step4: "4. Secure download:", step4_desc: "Your document will be downloaded automatically. Files are deleted from our servers to protect your privacy.", copyright: "The fastest and most secure PDF suite.", disclaimer: "Your files are processed securely and deleted automatically. We don't keep copies." },
      tools: {
        pdf_to_word: "PDF to Word", pdf_to_jpg: "PDF to JPG", merge_pdf: "Merge PDF", word_to_pdf: "Word to PDF", jpg_to_pdf: "JPG to PDF", edit_pdf: "Edit PDF", ppt_to_pdf: "PowerPoint to PDF", excel_to_pdf: "Excel to PDF", html_to_pdf: "HTML to PDF", pdf_to_ppt: "PDF to PowerPoint", pdf_to_excel: "PDF to Excel", pdf_to_pdfa: "PDF to PDF/A",
        unlock_pdf: "Unlock PDF", protect_pdf: "Protect PDF", sign_pdf: "Sign PDF", redact_pdf: "Redact PDF", compare_pdf: "Compare PDF"
      },
      home: {
        title: "Convert PDF to Word",
        subtitle: "Perfect conversion with images, tables, and preserved formatting. Powered by Cloud technology.",
        ads_top: "Google Ads Space - Top Banner",
        ads_mid: "Ad Space - Google AdSense",
        more_tools: "More tools to convert to PDF",
        group_to_pdf: "↑ Convert TO PDF",
        group_from_pdf: "↓ Convert FROM PDF",
        group_organize: "🔧 Organize PDF",
        group_security: "🔒 PDF Security",
        dropzone_btn: "Select PDF",
        dropzone_drag: "or drag and drop here",
        convert_btn: "Convert to Word",
        choose_another: "Choose another",
        ready_title: "Your Word is ready!",
        convert_another: "Convert another PDF",
        err_read: "Error reading file."
      },
      convert: {
        back: "← All tools",
        dropzone_btn_single: "Select file",
        dropzone_btn_multi: "Select files",
        dropzone_drag: "or drag and drop here",
        ready_title: "Conversion completed!",
        ready_desc: "Your file has been downloaded.",
        convert_another: "Convert another",
        convert_now: "Convert now",
        choose_another: "Choose another",
        selected_files: "selected files",
        err_no_file: "Converted file not received",
        err_read: "Error reading file"
      },
      merge: {
        title: "Merge PDFs",
        subtitle: "Combine multiple PDF files into one. Sort them by dragging or using the arrows, then merge them.",
        dropzone_title: "Drag PDFs here or click",
        dropzone_desc: "You can add multiple files at once",
        files_count: "file(s) — they will be merged in this order:",
        ready_title: "✅ PDFs merged and downloaded!",
        btn_merge_other: "Merge other PDFs",
        btn_merge_now: "Merge {count} PDFs",
        loading_msg: "Merging your PDF files...",
        err_min: "Add at least 2 PDF files to merge.",
        err_merge: "Error merging PDFs:"
      },
      edit: {
        title: "Edit PDF Pages",
        subtitle: "Delete unwanted pages or reorder them. You will see a preview of each page before saving.",
        dropzone_title: "Select PDF to edit",
        dropzone_desc: "Click or drag a PDF here",
        loading_msg: "Loading PDF pages...",
        pages: "pages",
        change_file: "Change file",
        page: "Page",
        original: "Original:",
        ready_title: "✅ Edited PDF downloaded!",
        btn_edit_other: "Edit another PDF",
        btn_save: "Save Edited PDF",
        processing_msg: "Generating edited PDF...",
        err_load: "Error loading PDF:",
        err_save: "Error generating PDF:"
      },
      unlock: {
        title: "Unlock PDF",
        subtitle: "Remove PDF password, eliminating encryption to use it freely.",
        enter_password: "Enter PDF password",
        btn_unlock: "Unlock PDF",
        err_password: "Password is incorrect or could not unlock."
      },
      protect: {
        title: "Protect PDF",
        subtitle: "Add a password to encrypt and protect your PDF against unauthorized access.",
        enter_password: "New password",
        enter_password_repeat: "Repeat password",
        btn_protect: "Protect PDF",
        err_mismatch: "Passwords do not match.",
        err_empty: "Password cannot be empty."
      },
      sign: {
        title: "Sign PDF",
        subtitle: "Add a signature to your PDF document. Upload a signature image, drag it over the document, and save the result.",
        dropzone_pdf: "Select PDF to sign",
        dropzone_sig: "Upload signature image",
        btn_save: "Save Signed PDF",
        ready_title: "✅ Signed PDF downloaded!",
        err_load: "Error loading PDF page",
        err_save: "Error generating signed PDF"
      },
      redact: {
        title: "Redact PDF",
        subtitle: "Hide confidential information by drawing black rectangles over the text and images of your PDF.",
        dropzone_pdf: "Select PDF to redact",
        btn_save: "Save Redacted PDF",
        ready_title: "✅ Redacted PDF downloaded!",
        err_load: "Error loading PDF page",
        err_save: "Error generating redacted PDF"
      },
      compare: {
        title: "Compare PDF",
        subtitle: "Upload two PDF documents and visually compare them side by side to quickly find differences.",
        dropzone_pdf1: "Select first PDF",
        dropzone_pdf2: "Select second PDF",
        err_load: "Error loading PDF documents"
      },
      pdf2word: {
        title: "Convert PDF to Word",
        subtitle: "Total precision conversion: images, tables, and original formatting perfectly preserved.",
        dropzone_btn: "Select PDF file",
        dropzone_drag: "or drag and drop here",
        ready_title: "Conversion completed!",
        ready_desc: "Your Word file has been downloaded.",
        convert_another: "Convert another PDF",
        convert_now: "Convert to Word",
        choose_another: "Choose another",
        err_read: "Error reading PDF file."
      },
      descriptions: {
        jpg_to_pdf: "High quality JPG, PNG or GIF images to PDF.",
        word_to_pdf: "Doc and .docx documents to identically formatted PDF.",
        ppt_to_pdf: "Pptx presentations to PDF with slides and images.",
        excel_to_pdf: "Xlsx spreadsheets to PDF with exact tables.",
        html_to_pdf: "HTML files to PDF with preserved styles.",
        pdf_to_jpg: "Extract PDF pages to JPG images.",
        pdf_to_word: "PDF to Word .docx with images and tables.",
        pdf_to_ppt: "PDF to editable .pptx presentation.",
        pdf_to_excel: "PDF tables to .xlsx spreadsheet.",
        pdf_to_pdfa: "Convert to ISO PDF/A archiving standard.",
        merge_pdf: "Combine multiple PDFs into one.",
        edit_pdf: "Delete or reorder pages in your PDF.",
        unlock_pdf: "Remove PDF password.",
        protect_pdf: "Add password to your PDF.",
        sign_pdf: "Sign your PDF documents.",
        redact_pdf: "Hide confidential information.",
        compare_pdf: "Compare two PDF documents."
      }
    }
  },
  fr: {
    translation: {
      nav: { tools: "Outils", home: "Accueil", help: "Aide", security: "Sécurité", privacy: "Confidentialité", contact: "Contact" },
      footer: { tools_title: "Outils PDF", help_title: "Comment utiliser les outils ?", config_title: "Configuration", language_label: "Langue de la plateforme", step1: "1. Sélectionnez votre outil :", step1_desc: "Choisissez entre convertir, fusionner ou éditer depuis le menu principal.", step2: "2. Téléchargez vos fichiers :", step2_desc: "Glissez-déposez vos documents ou cliquez pour parcourir votre PC.", step3: "3. Traitement rapide :", step3_desc: "Notre système cloud traite votre fichier en quelques secondes avec une qualité garantie.", step4: "4. Téléchargement sécurisé :", step4_desc: "Votre document sera téléchargé automatiquement. Les fichiers sont supprimés de nos serveurs pour protéger votre vie privée.", copyright: "La suite PDF la plus rapide et la plus sécurisée.", disclaimer: "Vos fichiers sont traités de manière sécurisée et supprimés automatiquement. Nous ne conservons aucune copie." },
      tools: {
        pdf_to_word: "PDF en Word", pdf_to_jpg: "PDF en JPG", merge_pdf: "Fusionner PDF", word_to_pdf: "Word en PDF", jpg_to_pdf: "JPG en PDF", edit_pdf: "Éditer PDF", ppt_to_pdf: "PowerPoint en PDF", excel_to_pdf: "Excel en PDF", html_to_pdf: "HTML en PDF", pdf_to_ppt: "PDF en PowerPoint", pdf_to_excel: "PDF en Excel", pdf_to_pdfa: "PDF en PDF/A",
        unlock_pdf: "Déverrouiller PDF", protect_pdf: "Protéger PDF", sign_pdf: "Signer PDF", redact_pdf: "Caviarder PDF", compare_pdf: "Comparer PDF"
      },
      home: {
        title: "Convertir PDF en Word",
        subtitle: "Conversion parfaite avec images, tableaux et format préservé. Propulsé par la technologie Cloud.",
        ads_top: "Espace Google Ads - Bannière supérieure",
        ads_mid: "Espace publicitaire - Google AdSense",
        more_tools: "Plus d'outils pour convertir en PDF",
        group_to_pdf: "↑ Convertir EN PDF",
        group_from_pdf: "↓ Convertir DEPUIS PDF",
        group_organize: "🔧 Organiser PDF",
        group_security: "🔒 Sécurité PDF",
        dropzone_btn: "Sélectionner PDF",
        dropzone_drag: "ou glissez-déposez ici",
        convert_btn: "Convertir en Word",
        choose_another: "Choisir un autre",
        ready_title: "Votre Word est prêt !",
        convert_another: "Convertir un autre PDF",
        err_read: "Erreur de lecture du fichier."
      },
      convert: {
        back: "← Tous les outils",
        dropzone_btn_single: "Sélectionner un fichier",
        dropzone_btn_multi: "Sélectionner des fichiers",
        dropzone_drag: "ou glissez-déposez ici",
        ready_title: "Conversion terminée !",
        ready_desc: "Votre fichier a été téléchargé.",
        convert_another: "Convertir un autre",
        convert_now: "Convertir maintenant",
        choose_another: "Choisir un autre",
        selected_files: "fichiers sélectionnés",
        err_no_file: "Fichier converti non reçu",
        err_read: "Erreur de lecture du fichier"
      },
      merge: {
        title: "Fusionner des PDF",
        subtitle: "Combinez plusieurs fichiers PDF en un seul. Triez-les en les faisant glisser ou en utilisant les flèches, puis fusionnez-les.",
        dropzone_title: "Faites glisser les PDF ici ou cliquez",
        dropzone_desc: "Vous pouvez ajouter plusieurs fichiers à la fois",
        files_count: "fichier(s) — ils seront fusionnés dans cet ordre :",
        ready_title: "✅ PDF fusionnés et téléchargés !",
        btn_merge_other: "Fusionner d'autres PDF",
        btn_merge_now: "Fusionner {count} PDF",
        loading_msg: "Fusion de vos fichiers PDF...",
        err_min: "Ajoutez au moins 2 fichiers PDF à fusionner.",
        err_merge: "Erreur lors de la fusion des PDF :"
      },
      edit: {
        title: "Éditer des pages PDF",
        subtitle: "Supprimez les pages indésirables ou réorganisez-les. Vous verrez un aperçu de chaque page avant d'enregistrer.",
        dropzone_title: "Sélectionnez le PDF à éditer",
        dropzone_desc: "Cliquez ou faites glisser un PDF ici",
        loading_msg: "Chargement des pages du PDF...",
        pages: "pages",
        change_file: "Changer de fichier",
        page: "Page",
        original: "Original :",
        ready_title: "✅ PDF édité téléchargé !",
        btn_edit_other: "Éditer un autre PDF",
        btn_save: "Enregistrer le PDF édité",
        processing_msg: "Génération du PDF édité...",
        err_load: "Erreur de chargement du PDF :",
        err_save: "Erreur de génération du PDF :"
      },
      unlock: {
        title: "Déverrouiller le PDF",
        subtitle: "Supprimez le mot de passe PDF, en éliminant le cryptage pour l'utiliser librement.",
        enter_password: "Entrez le mot de passe du PDF",
        btn_unlock: "Déverrouiller le PDF",
        err_password: "Le mot de passe est incorrect ou impossible à déverrouiller."
      },
      protect: {
        title: "Protéger le PDF",
        subtitle: "Ajoutez un mot de passe pour crypter et protéger votre PDF contre tout accès non autorisé.",
        enter_password: "Nouveau mot de passe",
        enter_password_repeat: "Répétez le mot de passe",
        btn_protect: "Protéger le PDF",
        err_mismatch: "Les mots de passe ne correspondent pas.",
        err_empty: "Le mot de passe ne peut pas être vide."
      },
      sign: {
        title: "Signer le PDF",
        subtitle: "Ajoutez une signature à votre document PDF. Téléchargez une image de signature, faites-la glisser sur le document et enregistrez.",
        dropzone_pdf: "Sélectionner le PDF à signer",
        dropzone_sig: "Télécharger l'image de la signature",
        btn_save: "Enregistrer le PDF signé",
        ready_title: "✅ PDF signé téléchargé !",
        err_load: "Erreur de chargement de la page PDF",
        err_save: "Erreur de génération du PDF signé"
      },
      redact: {
        title: "Caviarder le PDF",
        subtitle: "Masquez les informations confidentielles en dessinant des rectangles noirs sur le texte et les images de votre PDF.",
        dropzone_pdf: "Sélectionner le PDF à caviarder",
        btn_save: "Enregistrer le PDF Caviardé",
        ready_title: "✅ PDF caviardé téléchargé !",
        err_load: "Erreur de chargement de la page PDF",
        err_save: "Erreur de génération du PDF caviardé"
      },
      compare: {
        title: "Comparer les PDF",
        subtitle: "Téléchargez deux documents PDF et comparez-les visuellement côte à côte pour trouver rapidement les différences.",
        dropzone_pdf1: "Sélectionner le premier PDF",
        dropzone_pdf2: "Sélectionner le deuxième PDF",
        err_load: "Erreur de chargement des documents PDF"
      },
      pdf2word: {
        title: "Convertir PDF en Word",
        subtitle: "Conversion d'une précision totale : images, tableaux et format original parfaitement préservés.",
        dropzone_btn: "Sélectionner un fichier PDF",
        dropzone_drag: "ou glissez-déposez ici",
        ready_title: "Conversion terminée !",
        ready_desc: "Votre fichier Word a été téléchargé.",
        convert_another: "Convertir un autre PDF",
        convert_now: "Convertir en Word",
        choose_another: "Choisir un autre",
        err_read: "Erreur de lecture du fichier PDF."
      },
      descriptions: {
        jpg_to_pdf: "Images JPG, PNG ou GIF en PDF de haute qualité.",
        word_to_pdf: "Documents .doc et .docx en PDF au format identique.",
        ppt_to_pdf: "Présentations .pptx en PDF avec diapositives et images.",
        excel_to_pdf: "Feuilles de calcul .xlsx en PDF avec tableaux exacts.",
        html_to_pdf: "Fichiers HTML en PDF avec styles préservés.",
        pdf_to_jpg: "Extrayez des pages du PDF en images JPG.",
        pdf_to_word: "PDF en Word .docx avec images et tableaux.",
        pdf_to_ppt: "PDF en présentation .pptx modifiable.",
        pdf_to_excel: "Tableaux PDF en feuille de calcul .xlsx.",
        pdf_to_pdfa: "Convertissez à la norme d'archivage ISO PDF/A.",
        merge_pdf: "Combinez plusieurs PDF en un seul.",
        edit_pdf: "Supprimez ou réorganisez les pages de votre PDF.",
        unlock_pdf: "Supprimez le mot de passe PDF.",
        protect_pdf: "Ajoutez un mot de passe à votre PDF.",
        sign_pdf: "Signez vos documents PDF.",
        redact_pdf: "Masquez les informations confidentielles.",
        compare_pdf: "Comparez deux documents PDF."
      }
    }
  },
  pt: {
    translation: {
      nav: { tools: "Ferramentas", home: "Início", help: "Ajuda", security: "Segurança", privacy: "Privacidade", contact: "Contato" },
      footer: { tools_title: "Ferramentas PDF", help_title: "Como usar as ferramentas?", config_title: "Configuração", language_label: "Idioma da plataforma", step1: "1. Selecione sua ferramenta:", step1_desc: "Escolha entre converter, juntar ou editar no menu principal.", step2: "2. Faça upload dos arquivos:", step2_desc: "Arraste e solte seus documentos ou clique para procurar no seu PC.", step3: "3. Processamento rápido:", step3_desc: "Nosso sistema em nuvem processa seu arquivo em segundos com qualidade garantida.", step4: "4. Download seguro:", step4_desc: "Seu documento será baixado automaticamente. Os arquivos são excluídos dos nossos servidores para proteger sua privacidade.", copyright: "A suíte PDF mais rápida e segura.", disclaimer: "Seus arquivos são processados com segurança e excluídos automaticamente. Não guardamos cópias." },
      tools: {
        pdf_to_word: "PDF para Word", pdf_to_jpg: "PDF para JPG", merge_pdf: "Juntar PDF", word_to_pdf: "Word para PDF", jpg_to_pdf: "JPG para PDF", edit_pdf: "Editar PDF", ppt_to_pdf: "PowerPoint para PDF", excel_to_pdf: "Excel para PDF", html_to_pdf: "HTML para PDF", pdf_to_ppt: "PDF para PowerPoint", pdf_to_excel: "PDF para Excel", pdf_to_pdfa: "PDF para PDF/A",
        unlock_pdf: "Desbloquear PDF", protect_pdf: "Proteger PDF", sign_pdf: "Assinar PDF", redact_pdf: "Censurar PDF", compare_pdf: "Comparar PDF"
      },
      home: {
        title: "Converter PDF para Word",
        subtitle: "Conversão perfeita com imagens, tabelas e formatação preservada. Desenvolvido com tecnologia Cloud.",
        ads_top: "Espaço do Google Ads - Banner Superior",
        ads_mid: "Espaço Publicitário - Google AdSense",
        more_tools: "Mais ferramentas para converter em PDF",
        group_to_pdf: "↑ Converter PARA PDF",
        group_from_pdf: "↓ Converter DE PDF",
        group_organize: "🔧 Organizar PDF",
        group_security: "🔒 Segurança de PDF",
        dropzone_btn: "Selecionar PDF",
        dropzone_drag: "ou arraste e solte aqui",
        convert_btn: "Converter para Word",
        choose_another: "Escolher outro",
        ready_title: "Seu Word está pronto!",
        convert_another: "Converter outro PDF",
        err_read: "Erro ao ler asquivo."
      },
      convert: {
        back: "← Todas as ferramentas",
        dropzone_btn_single: "Selecionar arquivo",
        dropzone_btn_multi: "Selecionar arquivos",
        dropzone_drag: "ou arraste e solte aqui",
        ready_title: "Conversão concluída!",
        ready_desc: "Seu arquivo foi baixado.",
        convert_another: "Converter outro",
        convert_now: "Converter agora",
        choose_another: "Escolher outro",
        selected_files: "arquivos selecionados",
        err_no_file: "Arquivo convertido não recebido",
        err_read: "Erro ao ler arquivo"
      },
      merge: {
        title: "Juntar PDFs",
        subtitle: "Combine vários arquivos PDF em um. Ordene-os arrastando ou usando as setas, depois junte-os.",
        dropzone_title: "Arraste PDFs aqui ou clique",
        dropzone_desc: "Você pode adicionar vários arquivos de uma vez",
        files_count: "arquivo(s) — nesta ordem serão unidos:",
        ready_title: "✅ PDFs unidos e baixados!",
        btn_merge_other: "Juntar outros PDFs",
        btn_merge_now: "Juntar {count} PDFs",
        loading_msg: "Unindo seus arquivos PDF...",
        err_min: "Adicione pelo menos 2 arquivos PDF para unir.",
        err_merge: "Erro ao unir PDFs:"
      },
      edit: {
        title: "Editar Páginas do PDF",
        subtitle: "Exclua páginas indesejadas ou reordene-as. Você verá uma prévia de cada página antes de salvar.",
        dropzone_title: "Selecionar PDF para editar",
        dropzone_desc: "Clique ou arraste um PDF aqui",
        loading_msg: "Carregando páginas do PDF...",
        pages: "páginas",
        change_file: "Mudar arquivo",
        page: "Pág.",
        original: "Original:",
        ready_title: "✅ PDF editado baixado!",
        btn_edit_other: "Editar outro PDF",
        btn_save: "Salvar PDF Editado",
        processing_msg: "Gerando PDF editado...",
        err_load: "Erro ao carregar o PDF:",
        err_save: "Erro ao gerar o PDF:"
      },
      unlock: {
        title: "Desbloquear PDF",
        subtitle: "Remova a senha do PDF, eliminando a criptografia para usá-lo livremente.",
        enter_password: "Digite a senha do PDF",
        btn_unlock: "Desbloquear PDF",
        err_password: "A senha está incorreta ou não pôde desbloquear."
      },
      protect: {
        title: "Proteger PDF",
        subtitle: "Adicione uma senha para criptografar e proteger seu PDF contra acesso não autorizado.",
        enter_password: "Nova senha",
        enter_password_repeat: "Repita a senha",
        btn_protect: "Proteger PDF",
        err_mismatch: "As senhas não coincidem.",
        err_empty: "A senha não pode estar vazia."
      },
      sign: {
        title: "Assinar PDF",
        subtitle: "Adicione uma assinatura ao seu documento PDF. Faça upload de uma imagem da assinatura, arraste-a sobre o documento e salve.",
        dropzone_pdf: "Selecionar PDF para assinar",
        dropzone_sig: "Fazer upload da imagem da assinatura",
        btn_save: "Salvar PDF Assinado",
        ready_title: "✅ PDF assinado baixado!",
        err_load: "Erro ao carregar a página do PDF",
        err_save: "Erro ao gerar o PDF assinado"
      },
      redact: {
        title: "Censurar PDF",
        subtitle: "Oculte informações confidenciais desenhando retângulos pretos sobre o texto e as imagens do seu PDF.",
        dropzone_pdf: "Selecionar PDF para censurar",
        btn_save: "Salvar PDF Censurado",
        ready_title: "✅ PDF censurado baixado!",
        err_load: "Erro ao carregar a página do PDF",
        err_save: "Erro ao gerar o PDF censurado"
      },
      compare: {
        title: "Comparar PDF",
        subtitle: "Faça upload de dois documentos PDF e compare-os visualmente lado a lado para encontrar diferenças rapidamente.",
        dropzone_pdf1: "Selecionar primeiro PDF",
        dropzone_pdf2: "Selecionar segundo PDF",
        err_load: "Erro ao carregar os documentos PDF"
      },
      pdf2word: {
        title: "Converter PDF para Word",
        subtitle: "Conversão com precisão total: imagens, tabelas e formatação original perfeitamente preservadas.",
        dropzone_btn: "Selecionar arquivo PDF",
        dropzone_drag: "ou arraste e solte aqui",
        ready_title: "Conversão concluída!",
        ready_desc: "Seu arquivo Word foi baixado.",
        convert_another: "Converter outro PDF",
        convert_now: "Converter para Word",
        choose_another: "Escolher outro",
        err_read: "Erro ao ler arquivo PDF."
      },
      descriptions: {
        jpg_to_pdf: "Imagens JPG, PNG ou GIF para PDF em alta qualidade.",
        word_to_pdf: "Documentos .doc e .docx para PDF com formato idêntico.",
        ppt_to_pdf: "Apresentações .pptx para PDF com slides e imagens.",
        excel_to_pdf: "Planilhas .xlsx para PDF com tabelas exatas.",
        html_to_pdf: "Arquivos HTML para PDF com estilos preservados.",
        pdf_to_jpg: "Extraia páginas do PDF para imagens JPG.",
        pdf_to_word: "PDF para Word .docx com imagens e tabelas.",
        pdf_to_ppt: "PDF para apresentação .pptx editável.",
        pdf_to_excel: "Tabelas em PDF para planilha .xlsx.",
        pdf_to_pdfa: "Converter para padrão de arquivo ISO PDF/A.",
        merge_pdf: "Combine vários PDFs em um só.",
        edit_pdf: "Exclua ou reordene páginas do seu PDF.",
        unlock_pdf: "Remova a senha do PDF.",
        protect_pdf: "Adicione uma senha ao seu PDF.",
        sign_pdf: "Assine seus documentos PDF.",
        redact_pdf: "Oculte informações confidenciais.",
        compare_pdf: "Compare dois documentos PDF."
      }
    }
  },
  de: {
    translation: {
      nav: { tools: "Werkzeuge", home: "Startseite", help: "Hilfe", security: "Sicherheit", privacy: "Datenschutz", contact: "Kontakt" },
      footer: { tools_title: "PDF-Werkzeuge", help_title: "Wie benutzt man die Werkzeuge?", config_title: "Konfiguration", language_label: "Plattformsprache", step1: "1. Wählen Sie Ihr Werkzeug:", step1_desc: "Wählen Sie im Hauptmenü zwischen Konvertieren, Zusammenführen oder Bearbeiten.", step2: "2. Laden Sie Ihre Dateien hoch:", step2_desc: "Ziehen Sie Ihre Dokumente per Drag & Drop oder klicken Sie, um Ihren PC zu durchsuchen.", step3: "3. Schnelle Verarbeitung:", step3_desc: "Unser Cloud-System verarbeitet Ihre Datei in Sekundenschnelle mit garantierter Qualität.", step4: "4. Sicherer Download:", step4_desc: "Ihr Dokument wird automatisch heruntergeladen. Die Dateien werden von unseren Servern gelöscht, um Ihre Privatsphäre zu schützen.", copyright: "Die schnellste und sicherste PDF-Suite.", disclaimer: "Ihre Dateien werden sicher verarbeitet und automatisch gelöscht. Wir behalten keine Kopien." },
      tools: {
        pdf_to_word: "PDF in Word", pdf_to_jpg: "PDF in JPG", merge_pdf: "PDF zusammenführen", word_to_pdf: "Word in PDF", jpg_to_pdf: "JPG in PDF", edit_pdf: "PDF bearbeiten", ppt_to_pdf: "PowerPoint in PDF", excel_to_pdf: "Excel in PDF", html_to_pdf: "HTML in PDF", pdf_to_ppt: "PDF in PowerPoint", pdf_to_excel: "PDF in Excel", pdf_to_pdfa: "PDF in PDF/A",
        unlock_pdf: "PDF entsperren", protect_pdf: "PDF schützen", sign_pdf: "PDF unterschreiben", redact_pdf: "PDF schwärzen", compare_pdf: "PDF vergleichen"
      },
      home: {
        title: "PDF in Word konvertieren",
        subtitle: "Perfekte Konvertierung mit Bildern, Tabellen und erhaltener Formatierung. Angetrieben von der Cloud-Technologie.",
        ads_top: "Google Ads Space - Top Banner",
        ads_mid: "Werbefläche - Google AdSense",
        more_tools: "Weitere Werkzeuge zur PDF-Konvertierung",
        group_to_pdf: "↑ ZU PDF konvertieren",
        group_from_pdf: "↓ VON PDF konvertieren",
        group_organize: "🔧 PDF organisieren",
        group_security: "🔒 PDF-Sicherheit",
        dropzone_btn: "PDF auswählen",
        dropzone_drag: "oder hierher ziehen und ablegen",
        convert_btn: "In Word konvertieren",
        choose_another: "Ein anderes wählen",
        ready_title: "Ihr Word ist bereit!",
        convert_another: "Noch ein PDF konvertieren",
        err_read: "Fehler beim Lesen der Datei."
      },
      convert: {
        back: "← Alle Werkzeuge",
        dropzone_btn_single: "Datei auswählen",
        dropzone_btn_multi: "Dateien auswählen",
        dropzone_drag: "oder hierher ziehen",
        ready_title: "Konvertierung abgeschlossen!",
        ready_desc: "Ihre Datei wurde heruntergeladen.",
        convert_another: "Noch eins konvertieren",
        convert_now: "Jetzt konvertieren",
        choose_another: "Anderes wählen",
        selected_files: "Dateien ausgewählt",
        err_no_file: "Konvertierte Datei nicht empfangen",
        err_read: "Fehler beim Lesen der Datei"
      },
      merge: {
        title: "PDFs zusammenführen",
        subtitle: "Kombinieren Sie mehrere PDF-Dateien zu einer. Sortieren Sie sie durch Ziehen oder mit den Pfeilen und führen Sie sie dann zusammen.",
        dropzone_title: "PDFs hierher ziehen oder klicken",
        dropzone_desc: "Sie können mehrere Dateien gleichzeitig hinzufügen",
        files_count: "Datei(en) — sie werden in dieser Reihenfolge zusammengeführt:",
        ready_title: "✅ PDFs zusammengeführt und heruntergeladen!",
        btn_merge_other: "Andere PDFs zusammenführen",
        btn_merge_now: "{count} PDFs zusammenführen",
        loading_msg: "PDF-Dateien werden zusammengeführt...",
        err_min: "Fügen Sie mindestens 2 PDF-Dateien zum Zusammenführen hinzu.",
        err_merge: "Fehler beim Zusammenführen von PDFs:"
      },
      edit: {
        title: "PDF-Seiten bearbeiten",
        subtitle: "Löschen Sie unerwünschte Seiten oder ordnen Sie sie neu an. Sie sehen vor dem Speichern eine Vorschau jeder Seite.",
        dropzone_title: "PDF zum Bearbeiten auswählen",
        dropzone_desc: "Klicken oder ziehen Sie eine PDF hierher",
        loading_msg: "PDF-Seiten laden...",
        pages: "Seiten",
        change_file: "Datei ändern",
        page: "Seite",
        original: "Original:",
        ready_title: "✅ Bearbeitetes PDF heruntergeladen!",
        btn_edit_other: "Anderes PDF bearbeiten",
        btn_save: "Bearbeitetes PDF speichern",
        processing_msg: "Bearbeitetes PDF wird erstellt...",
        err_load: "Fehler beim Laden der PDF:",
        err_save: "Fehler beim Erstellen der PDF:"
      },
      unlock: {
        title: "PDF entsperren",
        subtitle: "Entfernen Sie das PDF-Passwort und beseitigen Sie die Verschlüsselung, um es frei zu verwenden.",
        enter_password: "Geben Sie das PDF-Passwort ein",
        btn_unlock: "PDF entsperren",
        err_password: "Das Passwort ist falsch oder konnte nicht entsperrt werden."
      },
      protect: {
        title: "PDF schützen",
        subtitle: "Fügen Sie ein Passwort hinzu, um Ihr PDF zu verschlüsseln und vor unbefugtem Zugriff zu schützen.",
        enter_password: "Neues Passwort",
        enter_password_repeat: "Passwort wiederholen",
        btn_protect: "PDF schützen",
        err_mismatch: "Passwörter stimmen nicht überein.",
        err_empty: "Das Passwort darf nicht leer sein."
      },
      sign: {
        title: "PDF unterschreiben",
        subtitle: "Fügen Sie Ihrem PDF-Dokument eine Unterschrift hinzu. Laden Sie ein Bild hoch, ziehen Sie es auf das Dokument und speichern Sie es.",
        dropzone_pdf: "PDF zum Unterschreiben auswählen",
        dropzone_sig: "Signaturbild hochladen",
        btn_save: "Signiertes PDF speichern",
        ready_title: "✅ Signiertes PDF heruntergeladen!",
        err_load: "Fehler beim Laden der PDF-Seite",
        err_save: "Fehler bei der Generierung der signierten PDF"
      },
      redact: {
        title: "PDF schwärzen",
        subtitle: "Verbergen Sie vertrauliche Informationen, indem Sie schwarze Rechtecke über den Text und die Bilder Ihrer PDF zeichnen.",
        dropzone_pdf: "PDF zum Schwärzen auswählen",
        btn_save: "Geschwärztes PDF speichern",
        ready_title: "✅ Geschwärztes PDF heruntergeladen!",
        err_load: "Fehler beim Laden der PDF-Seite",
        err_save: "Fehler bei der Generierung der geschwärzten PDF"
      },
      compare: {
        title: "PDF vergleichen",
        subtitle: "Laden Sie zwei PDF-Dokumente hoch und vergleichen Sie sie visuell nebeneinander, um schnell Unterschiede zu finden.",
        dropzone_pdf1: "Wählen Sie die erste PDF aus",
        dropzone_pdf2: "Wählen Sie die zweite PDF aus",
        err_load: "Fehler beim Laden der PDF-Dokumente"
      },
      pdf2word: {
        title: "PDF in Word konvertieren",
        subtitle: "Konvertierung mit absoluter Präzision: Bilder, Tabellen und ursprüngliche Formatierung perfekt erhalten.",
        dropzone_btn: "PDF-Datei auswählen",
        dropzone_drag: "oder hier ziehen und ablegen",
        ready_title: "Konvertierung abgeschlossen!",
        ready_desc: "Ihre Word-Datei wurde heruntergeladen.",
        convert_another: "Ein weiteres PDF konvertieren",
        convert_now: "In Word konvertieren",
        choose_another: "Ein anderes wählen",
        err_read: "Fehler beim Lesen der PDF-Datei."
      },
      descriptions: {
        jpg_to_pdf: "Hochwertige JPG-, PNG- oder GIF-Bilder in PDF.",
        word_to_pdf: "Doc- und .docx-Dokumente zu identisch formatierten PDFs.",
        ppt_to_pdf: "Pptx-Präsentationen in PDF mit Folien und Bildern.",
        excel_to_pdf: "Xlsx-Tabellenkalkulationen in PDF mit exakten Tabellen.",
        html_to_pdf: "HTML-Dateien zu PDF mit erhaltenen Stilen.",
        pdf_to_jpg: "Extrahieren Sie PDF-Seiten in JPG-Bilder.",
        pdf_to_word: "PDF zu Word .docx mit Bildern und Tabellen.",
        pdf_to_ppt: "PDF in eine bearbeitbare .pptx-Präsentation.",
        pdf_to_excel: "PDF-Tabellen in .xlsx-Tabelle.",
        pdf_to_pdfa: "In den ISO-PDF/A-Archivierungsstandard konvertieren.",
        merge_pdf: "Fassen Sie mehrere PDFs zu einer zusammen.",
        edit_pdf: "Löschen oder ordnen Sie Seiten in Ihrem PDF neu.",
        unlock_pdf: "PDF-Passwort entfernen.",
        protect_pdf: "Fügen Sie Ihrem PDF ein Passwort hinzu.",
        sign_pdf: "Unterschreiben Sie Ihre PDF-Dokumente.",
        redact_pdf: "Vertrauliche Informationen verbergen.",
        compare_pdf: "Zwei PDF-Dokumente vergleichen."
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "es", // idioma por defecto
    fallbackLng: "es",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
