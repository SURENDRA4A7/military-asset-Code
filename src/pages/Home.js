
import React from "react";
import { Link } from "react-router-dom";
import "./home.css"; // optional if you move styles to a CSS file

const Home = () => {
  return (
    <div className="home-container">
      <h1>Welcome to Military Asset Management</h1>
      <p>Select an option below:</p>
      <div className="home-links">
        <Link to="/dashboard" className="home-btn">📊 Dashboard</Link>
        <Link to="/add-asset" className="home-btn">➕ Add Asset</Link>
        <Link to="/purchases" className="home-btn">🛒 View Purchases</Link>
        <Link to="/transfers" className="home-btn">🛒 View Transfer</Link>
        <Link to="/AssignAsset" className="home-btn">➕ AssignAsset</Link>
        <Link to="/Expenditure" className="home-btn">➕ Expenditure</Link>
        <Link to="/guns" className="home-btn">Gun Gallery</Link>




      </div>
    </div>
  );
};

export default Home;
