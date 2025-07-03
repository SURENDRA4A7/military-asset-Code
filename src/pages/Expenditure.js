import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Expenditure.css';  

const Expenditure = () => {
  const [form, setForm] = useState({
    assetType: '',
    reason: '',
    quantity: '',
    date: ''
  });

  const [history, setHistory] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3031/api/expenditures', form);
      alert("Expenditure recorded!");
      setForm({ assetType: '', reason: '', quantity: '', date: '' });
      fetchHistory();
    } catch (err) {
      console.error(err);
      alert("Failed to record expenditure");
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await axios.get('http://localhost:3031/api/expenditures');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="expenditure-container">
      <h2>Record Asset Expenditure</h2>
      <form className="expenditure-form" onSubmit={handleSubmit}>
        <input name="assetType" placeholder="Asset Type" value={form.assetType} onChange={handleChange} required />
        <input name="reason" placeholder="Reason" value={form.reason} onChange={handleChange} required />
        <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={handleChange} required />
        <input name="date" type="date" value={form.date} onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>

      <h3>Expenditure History</h3>
      {history.length === 0 ? (
        <p style={{ color: 'gray' }}>No records yet.</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Asset</th>
              <th>Reason</th>
              <th>Qty</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, idx) => (
              <tr key={idx}>
                <td>{item.date}</td>
                <td>{item.assetType}</td>
                <td>{item.reason}</td>
                <td>{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Expenditure;
