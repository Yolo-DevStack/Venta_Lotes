import { useLots } from '../hooks/useLots';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import LotList from '../components/lots/LotList';
import LotFilter from '../components/lots/LotFilter';
import { Link } from 'react-router-dom';

const Home = () => {
  const { lots, locations, filters, setFilters, clearFilters } = useLots();

  return (
    <div>
      <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 md:py-32">
        <div className="absolute inset-0 bg-black/20"></div>
        <Container className="relative">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Encuentra el Lote de tus Sueños
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Los mejores terrenos en Veracruz al mejor precio. 
              Inversiones seguras en locations privilegiados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/lotes">
                <Button variant="accent" className="text-lg">
                  Ver Lotes Disponibles
                </Button>
              </Link>
              <Link to="/contacto">
                <Button variant="secondary" className="text-lg border-white text-white hover:bg-white hover:text-primary">
                  Contactar Asesor
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 bg-gray-50">
        <Container>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Lotes Disponibles
            </h2>
            <p className="text-gray-600">
              Explora nuestra selección de terrenos en las mejores ubicaciones
            </p>
          </div>

          <LotFilter
            filters={filters}
            setFilters={setFilters}
            locations={locations}
            clearFilters={clearFilters}
          />

          <LotList lots={lots} />
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Inversión Segura</h3>
              <p className="text-gray-600">Todos nuestros lotes cuentan con documentación legal verificada</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Ubicaciones Privilegiadas</h3>
              <p className="text-gray-600">Lotes en las zonas de mayorplusvalía de Veracruz</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.397 1.032a1 1 0 00-.627 1.122l.376 3.508c.19.917.88 1.628 1.782 1.82h1.344c.902 0 1.592-.903 1.782-1.82l.376-3.508a1 1 0 00-.627-1.122l-2.397-1.032a1 1 0 01-.502-1.21l1.498-4.493a1 1 0 01.948-.684H15a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Asesoría Personalizada</h3>
              <p className="text-gray-600">Te acompañamos en todo el proceso de compra</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;