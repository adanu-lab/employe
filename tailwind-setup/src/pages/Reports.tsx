import Layout from "../components/Layout";

export default function Reports() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Reports & Analytics</h1>
      <div className="bg-white p-6 rounded shadow">
        <p>Download evaluation reports:</p>
        <div className="space-x-4 mt-4">
          <button className="bg-green-600 text-white px-4 py-2 rounded">Export PDF</button>
          <button className="bg-yellow-600 text-white px-4 py-2 rounded">Export Excel</button>
        </div>
      </div>
    </Layout>
  );
}
