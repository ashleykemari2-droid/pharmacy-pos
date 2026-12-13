

import { useEffect, useState } from 'react';
import api from '../services/api';

function CustomersPage() {

  const [customers, setCustomers] = useState([]);

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone_number: '',
    email: ''
  });

  const fetchCustomers = async () => {
    try {

      const response = await api.get(
        '/customers'
      );

      setCustomers(response.data);

    } catch (error) {

      console.error(error);

    }
  };

  useEffect(() => {
    fetchCustomers();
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
        '/customers',
        formData
      );

      alert(
        'Customer added successfully'
      );

      fetchCustomers();

      setFormData({
        first_name: '',
        last_name: '',
        phone_number: '',
        email: ''
      });

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <div>
      <h1>Customers</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="first_name"
          placeholder="First Name"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="last_name"
          placeholder="Last Name"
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

        <button type="submit">
          Add Customer
        </button>

      </form>

      <br />

      <table
        border="1"
        cellPadding="10"
        style={{
          width: '100%',
          marginTop: '20px'
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr
              key={customer.customer_id}
            >
              <td>{customer.customer_id}</td>

              <td>{customer.first_name}</td>

              <td>{customer.last_name}</td>

              <td>{customer.phone_number}</td>

              <td>{customer.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default CustomersPage;