import { useState, useEffect } from "react";
import api from "../api";

function AddCampaign() {
  const [title, setTitle] = useState("");
  const [budget, setBudget] = useState("");
  const [clients, setClients] = useState([]); // store clients from API
  const [client, setClient] = useState(""); // selected client

  // Fetch clients from API when component mounts
  useEffect(() => {
    api.get("clients/").then(res => {
      setClients(res.data);
      if (res.data.length > 0) setClient(res.data[0].id); // default to first client
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    api.post("campaigns/", {
      title,
      budget,
      client,
      start_date: "2025-01-01",
      end_date: "2025-02-01",
    }).then(res => {
      alert("Campaign added!");
      setTitle("");
      setBudget("");
    });
  };

  return (
    <div>
      <h2>Create Campaign</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />

        {/* Client dropdown */}
        <select value={client} onChange={(e) => setClient(e.target.value)}>
          {clients.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddCampaign;
