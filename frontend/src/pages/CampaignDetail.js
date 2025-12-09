import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

function CampaignDetail() {
  const { id } = useParams();
  const [campaign, setCampaign] = useState({});
  const [kpi, setKpi] = useState({ impressions: '', clicks: '', conversions: '', cost_spent: '' });
  const [file, setFile] = useState(null);

  useEffect(() => {
    api.get(`campaigns/${id}/`)
      .then(res => setCampaign(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const handleKpiSubmit = (e) => {
    e.preventDefault();
    api.post("kpis/", { ...kpi, campaign: id })
      .then(res => alert("KPI Added"))
      .catch(err => console.log(err));
  };

  const handleFileUpload = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("campaign", id);

    api.post("creatives/", formData, { headers: { "Content-Type": "multipart/form-data" }})
      .then(res => alert("File uploaded"))
      .catch(err => console.log(err));
  };

  return (
    <div>
      <h2>{campaign.title}</h2>
      <p>Budget: {campaign.budget}</p>

      <h3>Add KPI</h3>
      <form onSubmit={handleKpiSubmit}>
        <input placeholder="Impressions" value={kpi.impressions} onChange={e => setKpi({...kpi, impressions: e.target.value})}/>
        <input placeholder="Clicks" value={kpi.clicks} onChange={e => setKpi({...kpi, clicks: e.target.value})}/>
        <input placeholder="Conversions" value={kpi.conversions} onChange={e => setKpi({...kpi, conversions: e.target.value})}/>
        <input placeholder="Cost Spent" value={kpi.cost_spent} onChange={e => setKpi({...kpi, cost_spent: e.target.value})}/>
        <button type="submit">Save KPI</button>
      </form>

      <h3>Upload Creative</h3>
      <form onSubmit={handleFileUpload}>
        <input type="file" onChange={e => setFile(e.target.files[0])}/>
        <button type="submit">Upload</button>
      </form>
    </div>
  );
}

export default CampaignDetail;
