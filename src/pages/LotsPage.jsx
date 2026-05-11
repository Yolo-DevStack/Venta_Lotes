import { useLots } from '../hooks/useLots';
import Container from '../components/common/Container';
import LotList from '../components/lots/LotList';
import LotFilter from '../components/lots/LotFilter';

const LotsPage = () => {
  const { lots, locations, filters, setFilters, clearFilters } = useLots();

  return (
    <div className="py-12">
      <Container>
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Nuestros Lotes</h1>
          <p className="text-gray-600 text-lg">
            Explora nuestra colección de terrenos en las mejores ubicaciones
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
    </div>
  );
};

export default LotsPage;