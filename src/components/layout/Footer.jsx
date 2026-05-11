import Container from '../common/Container';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <Container>
        <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">VentaLotes</h3>
            <p className="text-gray-400 text-sm">
              Tu mejor opción para encontrar el lote perfecto. 
              Facilitamos la compra de terrenos en Veracruz.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/lotes" className="text-gray-400 hover:text-white transition-colors">
                  Ver Lotes
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-gray-400 hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📍 Veracruz, México</li>
              <li>📞 (228) 123-4567</li>
              <li>✉️ info@ventalotes.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 py-4 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} VentaLotes. Todos los derechos reservados.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;