import { useEffect, useState } from 'react';
import api from '../services/api';


function MedicinesPage() {
  const [medicines, setMedicines] = useState([]);

  const [formData, setFormData] = useState({
    medicine_name: '',
    barcode: '',
    description: '',
    cost_price: '',
    selling_price: ''
  });

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const response = await api.get('/medicines');

      setMedicines(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post('/medicines', formData);

      alert('Medicine added successfully');

      fetchMedicines();

      setFormData({
        medicine_name: '',
        barcode: '',
        description: '',
        cost_price: '',
        selling_price: ''
      });

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Medicines</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="medicine_name"
          placeholder="Medicine Name"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="barcode"
          placeholder="Barcode"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="cost_price"
          placeholder="Cost Price"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="selling_price"
          placeholder="Selling Price"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Medicine
        </button>
      </form>

      <br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Barcode</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {medicines.map((medicine) => (
            <tr key={medicine.medicine_id}>
              <td>{medicine.medicine_id}</td>
              <td>{medicine.medicine_name}</td>
              <td>{medicine.barcode}</td>
              <td>{medicine.selling_price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MedicinesPage;