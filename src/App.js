import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Purchases from "./pages/Purchases";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AssetForm from "./components/AssetForm";
import Transfer from './pages/Transfer';
import AssignAsset from './pages/AssignAsset';
// ✅ Correct Imports
import Expenditure from './pages/Expenditure';   // This is the React component
             // This is just styling, no variable assigned





function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-asset" element={<AssetForm />} />
        <Route path="/purchases" element={<Purchases />} />
        <Route path="/transfers" element={<Transfer />} />
       <Route path="/AssignAsset" element={<AssignAsset />} />
       <Route path="/Expenditure" element={<Expenditure />} />   
      </Routes>
    </Router>
  );
}

export default App;
