# Constitution - Proyecto Venta de Lotes

## 1. Reglas Técnicas

### 1.1 Arquitectura de Componentes
- Utilizar React con componentes funcionales y hooks
- Crear componentes pequeños y reutilizables (Single Responsibility Principle)
- Exportar componentes por defecto cuando sea posible
- Usar Props para comunicación entre componentes
- Evitar componentes con más de 200 líneas de código

### 1.2 Estilos con Tailwind CSS
- Usar exclusivamente Tailwind CSS para estilos
- NO usar CSS inline (prohibido)
- NO usar archivos CSS sueltos (excepto configuración de Tailwind)
- Utilizar clases de Tailwind para diseño responsive
- Prefijos de utilidad: p-, m-, flex-, grid-, text-, bg-, etc.

### 1.3 Nomenclatura y Convenciones
- Componentes: PascalCase (e.g., LotCard, Navbar)
- Archivos de utilidades: camelCase (e.g., formatPrice.js)
- Hooks personalizados: camelCase con prefijo "use" (e.g., useLots)
- Carpetas: kebab-case (e.g., components, pages)

### 1.4 Estructura de Proyecto
```
src/
├── components/      # Componentes reutilizables
├── pages/          # Páginas de la aplicación
├── hooks/          # Hooks personalizados
├── utils/          # Funciones utilitarias
├── data/           # Datos estáticos (lotes, etc.)
└── App.jsx         # Componente principal
```

### 1.5 Diseño Responsive Mobile-First
- Diseñar primero para móviles, luego adaptar a desktop
- Usar prefix de Tailwind: sm: (640px), md: (768px), lg: (1024px)
- Pruebas en múltiples tamaños de pantalla

### 1.6 Accesibilidad
- Agregar atributos alt a todas las imágenes
- Usar etiquetas label en formularios
- Asegurar contraste mínimo de 4.5:1 en textos
- Usar HTML semántico (header, main, footer, article, section)
- Agregar aria-labels donde sea necesario

---

## 2. Reglas de UX/UI

### 2.1 Principios de Diseño
- Estilo moderno y minimalista
- Espacios en blanco adecuados (padding, margin)
- Tipografía legible y jerarquía visual clara
- Colores que generen confianza (verdes, azules, neutros)

### 2.2 Enfoque en Conversión
- Botones de acción prominentes y visibles
- Llamadas a la acción (CTA) claras en puntos estratégicos
- Información de precio visible y destacada
- Proceso de contacto simple y rápido

### 2.3 Navegación
- Menú simple y accesible
- Breadcrumbs en páginas de detalle
- Botón "Volver" visible
- Links claros a páginas principales

### 2.4 Componentes de Conversión
- Botón "Comprar" siempre visible
- Botón "Contactar" prominentemente ubicado
- Formulario de contacto accesible desde múltiples puntos

---

## 3. Reglas de Desarrollo

### 3.1 Calidad de Código
- Código limpio y legible
- Evitar código duplicado
- Extrar lógica común a hooks o utilidades
- Componentes con un solo propósito

### 3.2 Documentación
- Documentar componentes complejos con comentarios
- Crear archivo README.md para guía general
- Documentar decisiones técnicas importantes

### 3.3 Buenas Prácticas
- Usar JavaScript moderno (ES6+)
- Preferir funciones flecha cuando sea apropiado
- Usar async/await para operaciones asíncronas
- Manejar errores apropiadamente
- Usar console.log solo para debugging (eliminar en producción)

### 3.4 Control de Versiones
- Commits claros y descriptivos
- Ramas descriptivas (feature/listing, feature/detail, etc.)
- No hacer push directo a main/master

---

## 4. Reglas del Proceso SDD

### 4.1 Flujo de Trabajo
1. Crear/specificar antes de codificar
2. Documentar decisiones de diseño
3. Revisar specs antes de implementar
4. Verificar contra spec después de codificar

### 4.2 Alcance MVP
- Priorizar funcionalidades Core: listado, detalle, contacto
- Funcionalidades admin quedan para v2
- Evitar scope creep

---

## 5. Aplicación

Todas las reglas de esta constitución son de obligatorio cumplimiento para todos los desarrolladores del proyecto.