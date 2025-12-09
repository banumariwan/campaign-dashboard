import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    api.get("campaigns/")
      .then(res => setCampaigns(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Campaigns</h2>
      <ul>
        {campaigns.map(c => (
          <li key={c.id}>
            <Link to={`/campaign/${c.id}`}>{c.title}</Link> - {c.budget}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Campaigns;
