import { useEffect, useState } from "react";
import api from "../api";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

function Dashboard() {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    api.get("campaigns/")
      .then(res => setCampaigns(res.data))
      .catch(err => console.log(err));
  }, []);

  // Prepare Bar chart data (Budget vs Cost Spent)
  const barData = {
    labels: campaigns.map(c => c.title),
    datasets: [
      {
        label: "Budget",
        data: campaigns.map(c => c.budget),
        backgroundColor: "rgba(54, 162, 235, 0.5)",
      },
      {
        label: "Cost Spent",
        data: campaigns.map(c => c.cost_spent),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // Prepare Pie chart data (Budget allocation %)
  const pieData = {
    labels: campaigns.map(c => c.title),
    datasets: [
      {
        label: "Budget Allocation",
        data: campaigns.map(c => c.budget),
        backgroundColor: campaigns.map(() => `rgba(${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, 0.5)`),
      },
    ],
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{ width: "80%", margin: "auto" }}>
        <h3>Budget vs Cost Spent</h3>
        <Bar data={barData} options={{ responsive: true, plugins: { legend: { position: "top" } }}} />

        <h3>Budget Allocation</h3>
        <Pie data={pieData} options={{ responsive: true, plugins: { legend: { position: "right" } }}} />
      </div>
    </div>
  );
}

export default Dashboard;
