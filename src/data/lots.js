export const lots = [
  {
    id: '1',
    titulo: 'Lote Residencial El Paraiso',
    precio: 450000,
    ubicacion: 'El Paraiso, Veracruz',
    tamanho: 500,
    descripcion: 'Hermoso lote en zona residencial de alto crecimiento. Ideal para construir tu hogar soñado con todas las ventajas de una comunidad segura y organizada.',
    caracteristicas: ['Terreno plano', 'Agua potable', 'Luz eléctrica', 'Street pavimentada', 'Cerca de escuelas'],
    imagenes: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
      'https://images.unsplash.com/photo-1595877244574-e90b41c1b8b8?w=800',
      'https://images.unsplash.com/photo-1628072911748-33d913b1e1e1?w=800'
    ],
    fechaCreacion: '2026-01-15',
    estado: 'disponible'
  },
  {
    id: '2',
    titulo: 'Lote Campestre Costa Azul',
    precio: 680000,
    ubicacion: 'Costa Azul, Veracruz',
    tamanho: 1200,
    descripcion: 'Spacioso lote frente al mar, perfecto para casa de descanso o inversión turistica. Vista panorámica al océano y acceso directo a la playa.',
    caracteristicas: ['Frente al mar', 'Vista oceánica', 'Árboles nativos', 'Acceso a playa', 'Zona turística'],
    imagenes: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
    ],
    fechaCreacion: '2026-02-10',
    estado: 'disponible'
  },
  {
    id: '3',
    titulo: 'Lote Urbano Los Pinos',
    precio: 320000,
    ubicacion: 'Los Pinos, Xalapa',
    tamanho: 350,
    descripcion: 'Lote en zona urbana consolidada, todos los servicios disponibles. Ideal para vivienda familiar o proyecto comercial.',
    caracteristicas: ['Todos los servicios', 'Centro urbano', 'Transporte público', 'Cerca de tienda', 'Barrio seguro'],
    imagenes: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
    ],
    fechaCreacion: '2026-01-20',
    estado: 'disponible'
  },
  {
    id: '4',
    titulo: 'Lote de Montaña Monte Real',
    precio: 550000,
    ubicacion: 'Monte Real, Coatepec',
    tamanho: 800,
    descripcion: 'Lote en zona montañosa con clima agradable y naturaleza exuberante. Perfecto para quienes buscan tranquilidad y conexión con la naturaleza.',
    caracteristicas: ['Clima templado', 'Vistas montañas', 'Agua de manantial', 'Zona ruhda', 'Flora y fauna'],
    imagenes: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    ],
    fechaCreacion: '2026-02-05',
    estado: 'disponible'
  },
  {
    id: '5',
    titulo: 'Lote Comercial Centro',
    precio: 890000,
    ubicacion: 'Centro, Veracruz',
    tamanho: 450,
    descripcion: 'Excelente ubicación comercial en el corazón de la ciudad. Ideal para oficina, local comercial o inversión con alto rendimiento.',
    caracteristicas: ['Zona comercial', 'Alto tráfico', 'Todos los servicios', 'Estacionamiento', 'Excelente inversión'],
    imagenes: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800'
    ],
    fechaCreacion: '2026-03-01',
    estado: 'reservado'
  },
  {
    id: '6',
    titulo: 'Lote Residencial Flora',
    precio: 395000,
    ubicacion: 'Flora, Xalapa',
    tamanho: 420,
    descripcion: 'Lote residencial en colonia tranquila y familiar. Servicios básicos disponibles y excelente vecindario.',
    caracteristicas: ['Colonia familiar', 'Servicios básicos', 'Parque cercano', 'Escuela próxima', 'Transporte'],
    imagenes: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800'
    ],
    fechaCreacion: '2026-02-15',
    estado: 'disponible'
  }
];

export const getLotById = (id) => {
  return lots.find(lot => lot.id === id);
};

export const getAvailableLots = () => {
  return lots.filter(lot => lot.estado === 'disponible');
};

export const getLocations = () => {
  const locations = [...new Set(lots.map(lot => lot.ubicacion.split(', ')[1] || lot.ubicacion))];
  return locations.sort();
};