import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "./Dashboardnpx create-react-app my-app.css";

function Dashboard() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
   axios.get('http://localhost:3031/api/assets', {
  auth: {
    username: localStorage.getItem('username'),
    password: localStorage.getItem('password')
  }
})
.then(res => {
  console.log("Fetched Assets:", res.data);
  setAssets(res.data);
})
.catch(err => {
  console.error("Error fetching assets:", err);
});

  }, []);

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Type</th>
            <th>Name</th>
            <th>Opening</th>
            <th>Purchased</th>
            <th>Transferred In</th>
            <th>Transferred Out</th>
            <th>Assigned</th>
            <th>Expended</th>
            <th>Closing</th>
          </tr>
        </thead>
        <tbody>
          {assets.length === 0 ? (
            <tr>
              <td colSpan="9" className="text-center">No Data Found</td>
            </tr>
          ) : (
            assets.map((asset, index) => (
              <tr key={index}>
                <td>{asset.type}</td>
                <td>{asset.name}</td>
                <td>{asset.openingBalance}</td>
                <td>{asset.purchased}</td>
                <td>{asset.transferredIn}</td>
                <td>{asset.transferredOut}</td>
                <td>{asset.assigned}</td>
                <td>{asset.expended}</td>
                <td>{asset.closingBalance}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
