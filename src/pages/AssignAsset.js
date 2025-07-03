import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AssignAsset.css';

const AssignAsset = () => {
  const [assignment, setAssignment] = useState({
    assetType: '',
    personnel: '',
    quantity: '',
    date: ''
  });

  const [history, setHistory] = useState([]);

  const handleChange = (e) => {
    setAssignment({ ...assignment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3031/api/assignments', assignment);  // ✅ Correct port here
      alert("Asset Assigned Successfully!");
      setAssignment({ assetType: '', personnel: '', quantity: '', date: '' });
      fetchHistory();
    } catch (err) {
      console.error(err);
      alert("Assignment failed");
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await axios.get('http://localhost:3031/api/assignments');  // ✅ Correct port here
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="assign-container">
      <h2>Assign Assets to Personnel</h2>
      <form className="assign-form" onSubmit={handleSubmit}>
        <input name="assetType" placeholder="Asset Type" value={assignment.assetType} onChange={handleChange} required />
        <input name="personnel" placeholder="Personnel Name or ID" value={assignment.personnel} onChange={handleChange} required />
        <input name="quantity" type="number" placeholder="Quantity" value={assignment.quantity} onChange={handleChange} required />
        <input name="date" type="date" value={assignment.date} onChange={handleChange} required />
        <button type="submit">Assign</button>
      </form>

      <h3>Assignment History</h3>

      {history.length === 0 ? (
        <p style={{ color: 'gray' }}>No assignments found.</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Asset</th>
              <th>Personnel</th>
              <th>Qty</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, idx) => (
              <tr key={idx}>
                <td>{item.date}</td>
                <td>{item.assetType}</td>
                <td>{item.personnel}</td>
                <td>{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AssignAsset;
