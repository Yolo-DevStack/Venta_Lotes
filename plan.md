# Plan Técnico - Proyecto Venta de Lotes

## 1. Resumen del Proyecto

**Nombre:** Venta de Lotes - Landing Page MVP
**Tipo:** Single Page Application (SPA)
**Objetivo:** Sitio web para展示 y venta de lotes/terrenos con formulario de contacto

---

## 2. Fase 1: Setup y Configuración

### 2.1 Inicialización del Proyecto
- [ ] Crear proyecto React usando Vite (vite create)
- [ ] Seleccionar template React (JavaScript)
- [ ] Nombre del proyecto: `venta-lotes`

### 2.2 Instalación de Dependencias
- [ ] Instalar Tailwind CSS (`npm install -D tailwindcss postcss autoprefixer`)
- [ ] Inicializar Tailwind (`npx tailwindcss init -p`)
- [ ] Configurar tailwind.config.js con rutas de archivos
- [ ] Agregar directivas de Tailwind en index.css

### 2.3 Estructura de Carpetas
```
src/
├── components/
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   └── Container.jsx
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   ├── lots/
│   │   ├── LotCard.jsx
│   │   ├── LotList.jsx
│   │   ├── LotFilter.jsx
│   │   └── LotDetail.jsx
│   └── contact/
│       └── ContactForm.jsx
├── pages/
│   ├── Home.jsx
│   └── LotDetailPage.jsx
├── hooks/
│   └── useLots.js
├── utils/
│   ├── formatPrice.js
│   └── constants.js
├── data/
│   └── lots.js
├── App.jsx
├── main.jsx
└── index.css
```

### 2.4 Configuración Inicial
- [ ] Configurar Tailwind parapurge de clases usadas
- [ ] Agregar fuente base (Google Fonts - Inter o similar)
- [ ] Configurar colores personalizados en theme de Tailwind

---

## 3. Fase 2: UI Base - Componentes de Layout

### 3.1 Navbar (Header)
- [ ] Logo del proyecto (texto o imagen)
- [ ] Links de navegación: Inicio, Lotes, Contacto
- [ ] Menú responsive (hamburguesa para móvil)
- [ ] Sticky en scroll

### 3.2 Footer
- [ ] Información de contacto
- [ ] Links rápidos
- [ ] Copyright
- [ ] Redes sociales (opcional)

### 3.3 Container
- [ ] Componente wrapper para ancho máximo
- [ ] Padding responsive

### 3.4 Botones
- [ ] Variante primaria (filled)
- [ ] Variante secundaria (outline)
- [ ] Estados: default, hover, active, disabled

### 3.5 Card
- [ ] Estructura base para tarjetas
- [ ] Sombras y bordes
- [ ] Estados hover

---

## 4. Fase 3: Listado de Lotes

### 4.1 Datos de Prueba
- [ ] Crear archivo `src/data/lots.js`
- [ ] Agregar 6-8 lotes de ejemplo con datos completos
- [ ] Incluir variedad de precios, ubicaciones y tamaños

### 4.2 Componente LotCard
- [ ] Imagen del lote (object-cover)
- [ ] Título del lote
- [ ] Precio formateado
- [ ] Ubicación
- [ ] Tamaño (m²)
- [ ] Badge de estado
- [ ] Clickable → navega a detalle

### 4.3 Componente LotList
- [ ] Grid responsive (1-2-3 columnas)
- [ ] Mapeo de datos de lotes
- [ ] Mensaje si no hay lotes

### 4.4 Componente LotFilter
- [ ] Select de ubicación
- [ ] Inputs de rango de precio (mín/máx)
- [ ] Botón aplicar filtros
- [ ] Botón limpiar filtros
- [ ] Actualización en tiempo real

### 4.5 Página Home
- [ ] Hero section (título, subtítulo, CTA)
- [ ] Sección de filtros
- [ ] Grid de LotCard
- [ ] Integrar todos los componentes

---

## 5. Fase 4: Detalle de Lote

### 5.1 Página LotDetailPage
- [ ] Obtener ID del lote desde URL (useParams)
- [ ] Buscar lote en data
- [ ] Mostrar 404 si no existe
- [ ] Breadcrumb de navegación

### 5.2 Sección de Información
- [ ] Título y precio principal
- [ ] Ubicación y tamaño
- [ ] Descripción del lote
- [ ] Lista de características

### 5.3 Galería de Imágenes
- [ ] Imagen principal (grande)
- [ ] Thumbnails de imágenes adicionales
- [ ] Click en thumbnail cambia imagen principal
- [ ] Carrusel simple (opcional)

### 5.4 Botón de Acción
- [ ] Botón "Comprar" prominentemente visible
- [ ] Fixed/sticky en móvil
- [ ] Scroll a formulario al hacer click

---

## 6. Fase 5: Formulario de Contacto

### 6.1 Componente ContactForm
- [ ] Campos: nombre, email, teléfono, mensaje
- [ ] Labels para todos los inputs
- [ ] Placeholder apropiado
- [ ] Required en campos obligatorios

### 6.2 Validación
- [ ] Validar email con formato correcto
- [ ] Validar teléfono (mínimo dígitos)
- [ ] Validar mensaje (mínimo caracteres)
- [ ] Mostrar errores debajo de cada campo
- [ ] Prevenir envío si hay errores

### 6.3 Envío de Datos
- [ ] Handler de submit
- [ ] Simular envío (console.log)
- [ ] Mostrar mensaje de éxito
- [ ] Limpiar formulario después de enviar
- [ ] Opciones: cerrar modal o volver al inicio

### 6.4 Integración
- [ ] Modal o sección en página de detalle
- [ ] ID del lote incluido en los datos
- [ ] Animación de aparición (opcional)

---

## 7. Fase 6: Testing y Validación

### 7.1 Pruebas Visuales
- [ ] Verificar diseño en móvil (375px)
- [ ] Verificar diseño en tablet (768px)
- [ ] Verificar diseño en desktop (1024px+)
- [ ] Revisar consistencia de colores
- [ ] Revisar espaciados y alineación

### 7.2 Pruebas Funcionales
- [ ] Navegación entre páginas funciona
- [ ] Filtros applied correctly
- [ ] Click en tarjeta lleva a detalle
- [ ] Formulario valida correctamente
- [ ] Formulario muestra mensaje de éxito
- [ ] Links de navbar funcionan

### 7.3 Pruebas de Accesibilidad
- [ ] Imágenes tienen alt
- [ ] Labels en todos los inputs
- [ ] Contraste de colores adecuado
- [ ] Navegación por teclado funciona

### 7.4 Browser Testing
- [ ] Probar en Chrome
- [ ] Probar en Firefox
- [ ] Probar en Safari (si disponible)
- [ ] Probar en Edge

---

## 8. Fase 7: Preparación para Deploy

### 8.1 Optimización
- [ ] Eliminar console.logs de debugging
- [ ] Optimizar imágenes (si es necesario)
- [ ] Minificar build de producción

### 8.2 Build
- [ ] Ejecutar `npm run build`
- [ ] Verificar que no hay errores
- [ ] Revisar tamaño del bundle

### 8.3 Deployment Listo
- [ ] Carpeta `dist` lista para deploy
- [ ] Configuración de rutas (si es necesario)
- [ ] README actualizado con instrucciones

---

## 9. Dependencias y Paquetes

### Dependencias de Producción
- `react` (^18.x)
- `react-dom` (^18.x)
- `react-router-dom` (^6.x) - para navegación

### Dependencias de Desarrollo
- `vite` - build tool
- `tailwindcss` - estilos
- `postcss` - procesamiento CSS
- `autoprefixer` - prefijos automáticos

---

## 10. Estimación de Tiempo

| Fase | Descripción | Estimación |
|------|-------------|------------|
| 1 | Setup | 1-2 horas |
| 2 | UI Base | 2-3 horas |
| 3 | Listado | 2-3 horas |
| 4 | Detalle | 2-3 horas |
| 5 | Formulario | 2-3 horas |
| 6 | Testing | 1-2 horas |
| 7 | Deploy | 1 hora |
| **Total** | | **11-17 horas** |

---

## 11. Notas Adicionales

- Usar React Router v6 para navegación
- Datos estáticos en JSON para MVP
- No se necesita backend en v1
- Deploy posible en Vercel, Netlify o GitHub Pages