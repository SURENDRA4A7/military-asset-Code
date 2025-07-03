import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AssetList() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3031/api/assets')
      .then(response => {
        setAssets(response.data);
      })
      .catch(error => {
        console.error('Error fetching assets:', error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Military Assets</h2>
      <ul>
        {assets.map(asset => (
          <li key={asset.id}>
            {asset.name} ({asset.type}) - Opening: {asset.openingBalance}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AssetList;
