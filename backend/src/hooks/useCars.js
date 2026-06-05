import { useState, useEffect } from 'react';

export const useCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/backend/api/cars.php')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch cars');
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          // Filter out marked "sold" from public view, or handle it in UI
          // For now we pass all cars and let the UI decide, but normally sold cars might still be visible or hidden.
          // In the requirements "they can list the car as sold". It's good to show them as Sold.
          setCars(data);
        } else {
          setCars([]);
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { cars, loading, error };
};
