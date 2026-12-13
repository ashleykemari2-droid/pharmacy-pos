import { useEffect, useState } from 'react';
import api from '../services/api';

function SuppliersPage() {

  const [suppliers, setSuppliers] = useState([]);

  const [formData, setFormData] = useState({
    supplier_name: '',
    phone_number: '',
    email: '',
    address: ''
  });

  const fetchSuppliers = async () => {

    try {

      const response =
        await api.get('/suppliers');

      setSuppliers(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        '/suppliers',
        formData
      );

      alert(
        'Supplier added successfully'
      );

      fetchSuppliers();

    } catch(error) {

      console.error(error);

    }

  };

  return (
    <div>

      <h1>Suppliers</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="supplier_name"
          placeholder="Supplier Name"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="phone_number"
          placeholder="Phone Number"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Supplier
        </button>

      </form>

      <br />

      <table
        border="1"
        cellPadding="10"
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>

          {suppliers.map(
            (supplier) => (

              <tr
                key={supplier.supplier_id}
              >

                <td>
                  {supplier.supplier_id}
                </td>

                <td>
                  {supplier.supplier_name}
                </td>

                <td>
                  {supplier.phone_number}
                </td>

                <td>
                  {supplier.email}
                </td>

              </tr>

            )
          )}

        </tbody>
      </table>

    </div>
  );
}

export default SuppliersPage;