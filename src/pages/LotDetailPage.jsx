import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getLotById } from '../data/lots';
import Container from '../components/common/Container';
import LotDetail from '../components/lots/LotDetail';
import ContactForm from '../components/contact/ContactForm';

const LotDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const lot = getLotById(id);
  const [showModal, setShowModal] = useState(false);

  if (!lot) {
    return (
      <Container>
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Lote no encontrado</h1>
          <p className="text-gray-600 mb-8">El lote que buscas no existe o ha sido removido.</p>
          <Link to="/lotes" className="text-primary hover:underline">
            Ver todos los lotes
          </Link>
        </div>
      </Container>
    );
  }

  const handleBuy = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div>
      <Container className="py-8">
        <nav className="flex items-center text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-primary">Inicio</Link>
          <span className="mx-2">/</span>
          <Link to="/lotes" className="hover:text-primary">Lotes</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800 truncate">{lot.titulo}</span>
        </nav>

        <LotDetail lot={lot} onBuy={handleBuy} />
      </Container>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Comprar Lote</h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <ContactForm
              lotId={lot.id}
              lotTitle={lot.titulo}
              onClose={handleCloseModal}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default LotDetailPage;