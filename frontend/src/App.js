import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Campaigns from "./pages/Campaigns";
import AddCampaign from "./pages/AddCampaign";
import CampaignDetail from "./pages/CampaignDetail";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/create-campaign" element={<AddCampaign />} />
        <Route path="/campaign/:id" element={<CampaignDetail />} />

      </Routes>
    </Router>
  );
}

export default App;
