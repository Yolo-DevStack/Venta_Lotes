# Especificación - Proyecto Venta de Lotes (MVP)

## 1. Alcance MVP

El MVP (Minimum Viable Product) incluye únicamente funcionalidades orientadas al usuario final (comprador potencial). El panel de administración queda fuera del alcance inicial.

### 1.1 Funcionalidades Incluidas (v1.0)

| ID | Historia de Usuario | Prioridad |
|----|---------------------|-----------|
| HU-01 | Ver lista de lotes disponibles | Alta |
| HU-02 | Visualizar cada lote como tarjeta | Alta |
| HU-03 | Ver precio, ubicación y tamaño | Alta |
| HU-04 | Filtrar lotes por precio o ubicación | Alta |
| HU-05 | Seleccionar lote para ver detalles | Alta |
| HU-06 | Ver galería de imágenes del lote | Alta |
| HU-07 | Ver descripción completa del lote | Alta |
| HU-08 | Presionar botón "Comprar" | Alta |
| HU-09 | Abrir formulario de contacto | Alta |
| HU-10 | Enviar datos al vendedor | Alta |

### 1.2 Funcionalidades Excluidas (v2.0)

- Panel de administración
- Agregar nuevos lotes
- Editar lotes existentes
- Eliminar lotes
- Sistema de autenticación
- Dashboard de analytics
- Publicación de blog/noticias
- Chat en vivo

---

## 2. Historias de Usuario Detalladas

### HU-01: Ver lista de lotes disponibles

**Como** usuario visitante del sitio
**Quiero** ver una lista de todos los lotes disponibles para venta
**Para** explorar las opciones de compra

**Criterios de Aceptación:**
- La página principal muestra todos los lotes disponibles
- Cada lote se muestra como una tarjeta independiente
- La lista es responsive (móvil: 1 columna, tablet: 2 columnas, desktop: 3 columnas)
- Se muestra un mensaje si no hay lotes disponibles

---

### HU-02: Visualizar cada lote como tarjeta

**Como** usuario navegando por el listado
**Quiero** ver cada lote representado como una tarjeta visual
**Para** identificar rápidamente las opciones

**Criterios de Aceptación:**
- Cada tarjeta muestra: imagen principal, precio, ubicación, tamaño
- La tarjeta es clickeable y lleva a la vista de detalle
- Efecto hover sutil en escritorio
- Diseño coherente entre todas las tarjetas

---

### HU-03: Ver precio, ubicación y tamaño

**Como** usuario observando una tarjeta de lote
**Quiero** ver la información clave del lote
**Para** evaluar si me interesa

**Criterios de Aceptación:**
- Precio prominently displayed (formato moneda local)
- Ubicación visible (ciudad/barrio)
- Tamaño en metros cuadrados (m²)
- Etiquetas claras para cada dato

---

### HU-04: Filtrar lotes por precio o ubicación

**Como** usuario buscando opciones específicas
**Quiero** filtrar los lotes por criterios
**Para** encontrar lotes que cumplan mis necesidades

**Criterios de Aceptación:**
- Filtro por rango de precio (mín - máx)
- Filtro por ubicación (dropdown de ciudades disponibles)
- Filtros accesibles desde la barra lateral o superior
- Los filtros se aplican en tiempo real
- Botón para limpiar filtros

---

### HU-05: Seleccionar lote para ver detalles

**Como** usuario interesado en un lote específico
**Quiero** hacer clic en un lote y ver su información completa
**Para** tomar decisión de compra

**Criterios de Aceptación:**
- Click en tarjeta navega a página de detalle
- URL amigable (ej: /lote/123)
- Breadcrumb para navegar de vuelta al listado
- Carga rápida de la información

---

### HU-06: Ver galería de imágenes del lote

**Como** usuario viendo los detalles de un lote
**Quiero** ver múltiples fotos del lote
**Para** tener una mejor perspectiva del terreno

**Criterios de Aceptación:**
- Carrusel o grid de imágenes
- Al menos 3-5 imágenes por lote
- Navegación entre imágenes (flechas o thumbnails)
- Primera imagen como imagen principal

---

### HU-07: Ver descripción completa del lote

**Como** usuario leyendo los detalles de un lote
**Quiero** ver información adicional sobre el lote
**Para** conocer características del terreno

**Criterios de Aceptación:**
- Descripción del lote (texto)
- Características: dimensión, topografía, servicios disponibles
- Información de ubicación detallada
- Mapa reference (opcional)

---

### HU-08: Presionar botón "Comprar"

**Como** usuario convencido de comprar un lote
**Quiero** hacer clic en el botón "Comprar"
**Para** iniciar el proceso de adquisición

**Criterios de Aceptación:**
- Botón prominently visible en la página de detalle
- Texto claro "Comprar" o "Estoy Interesado"
- Click abre el formulario de contacto
- El botón está siempre visible (sticky en móvil)

---

### HU-09: Abrir formulario de contacto

**Como** usuario que quiere contactar al vendedor
**Quiero** acceder a un formulario de contacto
**Para** enviar mi información

**Criterios de Aceptación:**
- Modal o página dedicada con el formulario
- Campos: nombre, email, teléfono, mensaje
- Validación de campos obligatorios
- Botón de envío claro

---

### HU-10: Enviar datos al vendedor

**Como** usuario completando el formulario
**Quiero** enviar mi información de contacto
**Para** que el vendedor me contacte

**Criterios de Aceptación:**
- Validación de email correcto
- Mensaje de éxito después del envío
- Datos del lote se incluyen automáticamente
- Opción de volver al listado después de enviar

---

## 3. Modelo de Datos (MVP)

### Lote
```
- id: string (identificador único)
- titulo: string (nombre del lote)
- precio: number (valor en moneda local)
- ubicacion: string (ciudad/barrio)
- tamanho: number (m²)
- descripcion: string (texto completo)
- caracteristicas: string[] (lista de features)
- imagenes: string[] (urls de imágenes)
- fechaCreacion: date
- estado: 'disponible' | 'vendido' | 'reservado'
```

### Contacto (envío)
```
- nombre: string
- email: string
- telefono: string
- mensaje: string
- loteId: string (referencia)
- fecha: date
```

---

## 4. Roadmap Futuros (v2.0)

### Funcionalidades Admin
- **HU-11**: Agregar nuevos lotes desde panel admin
- **HU-12**: Editar información de lotes existentes
- **HU-13**: Eliminar lotes del catálogo
- **HU-14**: Gestionar estado del lote (disponible/vendido/reservado)

### Funcionalidades Extra
- **HU-15**: Sistema de autenticación para usuarios
- **HU-16**: Panel de administración con dashboard
- **HU-17**: Gestión de imágenes (upload, delete)
- **HU-18**: Notificaciones por email al admin
- **HU-19**: Blog o sección de noticias
- **HU-20**: Chat en vivo con visitantes

---

## 5. Notas Técnicas

- Los datos de lotes serán estáticos (JSON) para el MVP
- No hay backend; el formulario simulará envío (log en consola)
- Responsive design es obligatorio
- Accesibilidad WCAG nivel A mínimo