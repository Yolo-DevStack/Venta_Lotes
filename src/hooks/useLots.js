import { useState, useMemo } from 'react';
import { lots, getLotById, getLocations } from '../data/lots';

export const useLots = () => {
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    location: ''
  });

  const locations = useMemo(() => getLocations(), []);

  const filteredLots = useMemo(() => {
    return lots.filter(lot => {
      if (filters.location && !lot.ubicacion.includes(filters.location)) {
        return false;
      }
      if (filters.minPrice && lot.precio < parseInt(filters.minPrice)) {
        return false;
      }
      if (filters.maxPrice && lot.precio > parseInt(filters.maxPrice)) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const clearFilters = () => {
    setFilters({ minPrice: '', maxPrice: '', location: '' });
  };

  return {
    lots: filteredLots,
    allLots: lots,
    locations,
    filters,
    setFilters,
    clearFilters,
    getLotById
  };
};