
import React, { useEffect, useState } from "react";
import "./purchases.css";

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    const fakeData = [
      { id: 1, name: "AK-47", quantity: 20, date: "2025-07-01" },
      { id: 2, name: "Bulletproof Vest", quantity: 15, date: "2025-06-28" },
    ];
    setPurchases(fakeData);
  }, []);

  return (
    <div className="purchases-container">
      <h2>Purchase Records</h2>
      <table className="purchases-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Asset Name</th>
            <th>Quantity</th>
            <th>Purchase Date</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Purchases;
