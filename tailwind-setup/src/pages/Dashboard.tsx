import Layout from "../components/Layout";
import { Card } from "../components/Card";
import Chart from "../components/Chart";

export default function Dashboard() {
  return (
    <Layout>
      <h1 className="text-3x1 font-bold mb-4"> Dashboard</h1>
      <Chart />
    </Layout>
  );
}

