import { useNavigate } from 'react-router-dom';
import Card from '../common/Card';
import { formatPrice, formatNumber } from '../../utils/formatPrice';

const LotCard = ({ lot }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/lote/${lot.id}`);
  };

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
    <Card hoverable onClick={handleClick}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={lot.imagenes[0]}
          alt={lot.titulo}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <span className={`absolute top-3 right-3 ${statusColors[lot.estado]} text-white text-xs px-2 py-1 rounded-full`}>
          {statusLabels[lot.estado]}
        </span>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
          {lot.titulo}
        </h3>
        
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {lot.ubicacion}
        </div>

        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-primary">
              {formatPrice(lot.precio)}
            </span>
          </div>
          <div className="text-gray-500 text-sm">
            <span className="font-medium">{formatNumber(lot.tamanho)}</span> m²
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LotCard;