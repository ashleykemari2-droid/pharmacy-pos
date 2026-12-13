import { Link, Routes, Route } from 'react-router-dom';

import DashboardPage from '../pages/DashboardPage';
import MedicinesPage from '../pages/MedicinesPage';
import InventoryPage from '../pages/InventoryPage';
import CustomersPage from '../pages/CustomersPage';
import SalesPage from '../pages/SalesPage';
import SuppliersPage from '../pages/SuppliersPage';
import ReportsPage from '../pages/ReportsPage';
import PrescriptionsPage from '../pages/PrescriptionsPage';

function MainLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <aside
        style={{
          width: '250px',
          background: '#1e293b',
          color: 'white',
          padding: '20px'
        }}
      >
        <h2>Pharmacy POS</h2>

        <nav>
          <p><Link to="/">Dashboard</Link></p>
          <p><Link to="/medicines">Medicines</Link></p>
          <p><Link to="/inventory">Inventory</Link></p>
          <p><Link to="/customers">Customers</Link></p>
          <p><Link to="/sales">Sales</Link></p>
          <p><Link to="/suppliers">Suppliers</Link></p>
          <p><Link to="/reports">Reports</Link></p>
          <p><Link to="/prescriptions">Prescriptions</Link></p>

          <br />

          <button
            onClick={() => {
              localStorage.removeItem('token');
              window.location.reload();
            }}
          >
            Logout
          </button>
        </nav>
      </aside>

      <main
        style={{
          flex: 1,
          padding: '20px'
        }}
      >
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/medicines" element={<MedicinesPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/suppliers" element={<SuppliersPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/prescriptions" element={<PrescriptionsPage />} />
        </Routes>
      </main>

    </div>
  );
}

export default MainLayout;