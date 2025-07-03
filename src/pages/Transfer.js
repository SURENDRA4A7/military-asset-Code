import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Transfer.css';

const Transfer = () => {
  const [transferData, setTransferData] = useState({
    fromBase: '',
    toBase: '',
    assetType: '',
    quantity: '',
    date: ''
  });

  const [history, setHistory] = useState([]);

  const handleChange = (e) => {
    setTransferData({ ...transferData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3031/api/transfers', transferData);
      alert('Transfer successful!');
      setTransferData({ fromBase: '', toBase: '', assetType: '', quantity: '', date: '' });
      fetchHistory();
    } catch (error) {
      console.error(error);
      alert('Transfer failed');
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get('http://localhost:3031/api/transfers');
      setHistory(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="transfer-container">
      <h2>Transfer Assets Between Bases</h2>
      <form onSubmit={handleSubmit} className="transfer-form">
        <input name="fromBase" placeholder="From Base" value={transferData.fromBase} onChange={handleChange} required />
        <input name="toBase" placeholder="To Base" value={transferData.toBase} onChange={handleChange} required />
        <input name="assetType" placeholder="Asset Type" value={transferData.assetType} onChange={handleChange} required />
        <input name="quantity" placeholder="Quantity" type="number" value={transferData.quantity} onChange={handleChange} required />
        <input name="date" type="date" value={transferData.date} onChange={handleChange} required />
        <button type="submit">Submit Transfer</button>
      </form>

      <h3>Transfer History</h3>
      <table className="history-table">
        <thead>
          <tr>
            <th>Date</th><th>From</th><th>To</th><th>Asset</th><th>Qty</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item, index) => (
            <tr key={index}>
              <td>{item.date}</td>
              <td>{item.fromBase}</td>
              <td>{item.toBase}</td>
              <td>{item.assetType}</td>
              <td>{item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Transfer;
