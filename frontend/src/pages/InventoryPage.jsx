import { useEffect, useState } from 'react';
import api from '../services/api';

function InventoryPage() {

  const [lowStock, setLowStock] = useState([]);
  const [expiring, setExpiring] = useState([]);

  useEffect(() => {

    fetchLowStock();
    fetchExpiring();

  }, []);

  const fetchLowStock = async () => {

    try {

      const response =
        await api.get(
          '/inventory/low-stock'
        );

      setLowStock(response.data);

    } catch(error) {

      console.error(error);

    }

  };

  const fetchExpiring = async () => {

    try {

      const response =
        await api.get(
          '/inventory/expiring'
        );

      setExpiring(response.data);

    } catch(error) {

      console.error(error);

    }

  };

  return (
    <div>

      <h1>Inventory Alerts</h1>

      <h2 style={{color: 'red'}}>
        Low Stock
      </h2>

      {lowStock.length === 0 ? (
        <p>No low stock alerts</p>
      ) : (
        <ul>
          {lowStock.map((item) => (
            <li key={item.batch_id}>
              {item.medicine_name}
              {' - '}
              {item.quantity}
              remaining
            </li>
          ))}
        </ul>
      )}

      <hr />

      <h2 style={{color: 'orange'}}>
        Expiring Soon
      </h2>

      {expiring.length === 0 ? (
        <p>No expiring medicines</p>
      ) : (
        <ul>
          {expiring.map((item) => (
            <li key={item.batch_id}>
              {item.medicine_name}
              {' - '}
              {item.expiry_date}
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}

export default InventoryPage;