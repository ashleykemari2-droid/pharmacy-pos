import { useEffect, useState } from 'react';
import api from '../services/api';

function SalesPage() {
  const [sales, setSales] = useState([]);
  const [batches, setBatches] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);

  const [formData, setFormData] = useState({
    batch_id: '',
    quantity: ''
  });

  const fetchSales = async () => {
    try {
      const response = await api.get('/sales');
      setSales(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchBatches = async () => {
    try {
      const response = await api.get('/batches');
      setBatches(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSales();
    fetchBatches();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'batch_id') {
      const selected = batches.find(
        (batch) => batch.batch_id == value
      );

      setSelectedStock(
        selected?.quantity || 0
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (
        Number(formData.quantity) >
        Number(selectedStock)
      ) {
        alert(
          `Only ${selectedStock} units available`
        );

        return;
      }

      await api.post(
        '/sales',
        formData
      );

      alert(
        'Sale completed successfully'
      );

      fetchSales();
      fetchBatches();

      setFormData({
        batch_id: '',
        quantity: ''
      });

    } catch (error) {
      const message =
        error.response?.data?.message;

      alert(
        message || 'Sale failed'
      );

      console.error(error);
    }
  };

  return (
    <div>
      <h1>Sales</h1>

      <form onSubmit={handleSubmit}>

        <select
          name="batch_id"
          value={formData.batch_id}
          onChange={handleChange}
          style={{
            width: '300px',
            height: '40px'
          }}
        >
          <option value="">
            Select Batch
          </option>

          {batches.map((batch) => (
            <option
              key={batch.batch_id}
              value={batch.batch_id}
            >
              {batch.medicine_name} - {batch.batch_number}
            </option>
          ))}
        </select>

        {selectedStock !== null && (
          <p>
            Available Stock: {selectedStock}
          </p>
        )}

        <br />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
        />

        <br />
        <br />

        <button type="submit">
          Complete Sale
        </button>

      </form>

      <hr />

      <h2>Sales History</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: '100%'
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {sales.map((sale) => (
            <tr key={sale.sale_id}>
              <td>{sale.sale_id}</td>
              <td>{sale.sale_date}</td>
              <td>{sale.total_amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default SalesPage;
      