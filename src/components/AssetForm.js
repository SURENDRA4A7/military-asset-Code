import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AssetForm() {
  const [form, setForm] = useState({
    type: '',
    name: '',
    openingBalance: 0,
    purchased: 0,
    transferredIn: 0,
    transferredOut: 0,
    assigned: 0,
    expended: 0,
    closingBalance: 0
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await axios.post('http://localhost:3031/api/assets', form, {
      auth: {
        username: localStorage.getItem("username"),
        password: localStorage.getItem("password")
      }
    });
    alert("Asset added successfully");
    navigate("/dashboard");
  } catch (error) {
    console.error("Error adding asset:", error);
    alert("Failed to add asset");
  }
};

  return (
    <div className="container mt-4" style={{ maxWidth: '600px' }}>
      <h2>Add New Asset</h2>
      <form onSubmit={handleSubmit}>
        <div className="row">
          {Object.keys(form).map((key) => (
            <div className="col-md-6 mb-3" key={key}>
              <label className="form-label">{key}</label>
              <input
                type={key === 'name' || key === 'type' ? 'text' : 'number'}
                name={key}
                value={form[key]}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
          ))}
        </div>
        <button type="submit" className="btn btn-success w-100">Submit</button>
      </form>
    </div>
  );
}

export default AssetForm;
