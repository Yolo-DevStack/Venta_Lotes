import { useState } from 'react';
import { formatPrice, formatNumber } from '../../utils/formatPrice';

const LotDetail = ({ lot, onBuy }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  const statusColors = {
    disponible: 'bg-green-500',
    reservado: 'bg-yellow-500',
    vendido: 'bg-red-500'
  };

  const statusLabels = {
    disponible: 'Disponible',
    reservado: 'Reservado',
    vendido: 'Vendido'
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <div className="relative h-96 rounded-xl overflow-hidden mb-4">
          <img
            src={lot.imagenes[selectedImage]}
            alt={`${lot.titulo} - Imagen ${selectedImage + 1}`}
            className="w-full h-full object-cover"
          />
          <span className={`absolute top-4 right-4 ${statusColors[lot.estado]} text-white px-3 py-1 rounded-full`}>
            {statusLabels[lot.estado]}
          </span>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2">
          {lot.imagenes.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                selectedImage === index ? 'border-primary' : 'border-transparent'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{lot.titulo}</h1>
        
        <div className="flex items-center text-gray-500 mb-4">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-lg">{lot.ubicacion}</span>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-sm text-gray-500">Precio</p>
              <p className="text-3xl font-bold text-primary">{formatPrice(lot.precio)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Tamaño</p>
              <p className="text-2xl font-semibold text-gray-700">{formatNumber(lot.tamanho)} m²</p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Descripción</h2>
          <p className="text-gray-600 leading-relaxed">{lot.descripcion}</p>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Características</h2>
          <ul className="grid grid-cols-2 gap-2">
            {lot.caracteristicas.map((feature, index) => (
              <li key={index} className="flex items-center text-gray-600">
                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onBuy}
          className="w-full bg-primary hover:bg-primary-dark text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors"
        >
          Comprar Ahora
        </button>
      </div>
    </div>
  );
};

export default LotDetail;