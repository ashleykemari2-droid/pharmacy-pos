import { useEffect, useState } from 'react';
import api from '../services/api';

function DashboardPage() {

  const [stats, setStats] = useState({
    totalMedicines: 0,
    totalCustomers: 0,
    totalSales: 0,
    totalSuppliers: 0
  });

  const fetchStats = async () => {
    try {

      const response =
        await api.get('/dashboard');

      setStats(response.data);

    } catch (error) {

      console.error(error);

    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div>

      <h1>Dashboard</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(2, 1fr)',
          gap: '20px'
        }}
      >

        <div
          style={{
            padding: '20px',
            background: '#dbeafe',
            borderRadius: '10px'
          }}
        >
          <h3>Total Medicines</h3>
          <h1>{stats.totalMedicines}</h1>
        </div>

        <div
          style={{
            padding: '20px',
            background: '#dcfce7',
            borderRadius: '10px'
          }}
        >
          <h3>Total Customers</h3>
          <h1>{stats.totalCustomers}</h1>
        </div>

        <div
          style={{
            padding: '20px',
            background: '#fef3c7',
            borderRadius: '10px'
          }}
        >
          <h3>Total Sales</h3>
          <h1>{stats.totalSales}</h1>
        </div>

        <div
          style={{
            padding: '20px',
            background: '#fee2e2',
            borderRadius: '10px'
          }}
        >
          <h3>Total Suppliers</h3>
          <h1>{stats.totalSuppliers}</h1>
        </div>

      </div>

    </div>
  );
}

export default DashboardPage;