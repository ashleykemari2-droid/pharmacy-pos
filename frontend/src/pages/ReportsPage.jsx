import { useEffect, useState } from 'react';
import api from '../services/api';

function ReportsPage() {

  const [dailySales, setDailySales] =
    useState([]);

  const [profitReport, setProfitReport] =
    useState({
      revenue: 0,
      costs: 0,
      profit: 0
    });

  useEffect(() => {

    fetchDailySales();
    fetchProfitReport();

  }, []);

  const fetchDailySales = async () => {

    try {

      const response =
        await api.get(
          '/reports/daily-sales'
        );

      setDailySales(
        response.data
      );

    } catch(error) {

      console.error(error);

    }

  };

  const fetchProfitReport = async () => {

    try {

      const response =
        await api.get(
          '/reports/profit'
        );

      setProfitReport(
        response.data
      );

    } catch(error) {

      console.error(error);

    }

  };

  return (
    <div>

      <h1>Reports</h1>

      <h2>Profit Report</h2>

      <div
        style={{
          padding: '20px',
          background: '#f3f4f6',
          borderRadius: '10px'
        }}
      >

        <p>
          Revenue:
          {profitReport.revenue}
        </p>

        <p>
          Costs:
          {profitReport.costs}
        </p>

        <p>
          Profit:
          {profitReport.profit}
        </p>

      </div>

      <br />

      <h2>Daily Sales</h2>

      <table
        border="1"
        cellPadding="10"
      >
        <thead>
          <tr>
            <th>Date</th>
            <th>Sales</th>
            <th>Revenue</th>
          </tr>
        </thead>

        <tbody>

          {dailySales.map((day, index) => (

            <tr key={index}>

              <td>
                {day.day}
              </td>

              <td>
                {day.total_sales}
              </td>

              <td>
                {day.revenue}
              </td>

            </tr>

          ))}

        </tbody>
      </table>

    </div>
  );
}

export default ReportsPage;