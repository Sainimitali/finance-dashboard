import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";

export default function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-03-01", amount: 5000, category: "Salary", type: "income" },
    { id: 2, date: "2026-03-02", amount: 1200, category: "Food", type: "expense" },
    { id: 3, date: "2026-03-03", amount: 800, category: "Shopping", type: "expense" },
  ]);

  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  let income = 0, expense = 0;
  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const addTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: "2026-04-01",
      amount: 1000,
      category: "Misc",
      type: "expense"
    };
    setTransactions([...transactions, newTx]);
  };

  const categoryMap = {};
  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const topCategory = Object.keys(categoryMap).length
    ? Object.keys(categoryMap).reduce((a, b) =>
        categoryMap[a] > categoryMap[b] ? a : b
      )
    : "None";
    const categoryData = Object.keys(categoryMap).map(key => ({
  name: key,
  value: categoryMap[key]
}));

  return (
   
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Finance Dashboard</h1>

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div>Balance: ₹{income - expense}</div>
        <div>Income: ₹{income}</div>
        <div>Expense: ₹{expense}</div>
      </div>
      {/* Line Chart */}
<h3 style={{ marginTop: "20px" }}>Spending Trend</h3>

<LineChart width={400} height={200} data={transactions}>
  <XAxis dataKey="date" />
  <YAxis />
  <Tooltip />
  <Line type="monotone" dataKey="amount" stroke="#8884d8" />
</LineChart>

{/* Pie Chart */}
<h3 style={{ marginTop: "20px" }}>Spending Breakdown</h3>

<PieChart width={400} height={300}>
  <Pie
    data={categoryData}
    dataKey="value"
    nameKey="name"
    outerRadius={100}
    fill="#8884d8"
    label
  >
    {categoryData.map((entry, index) => (
      <Cell
        key={index}
        fill={["#8884d8", "#82ca9d", "#ffc658", "#ff8042"][index % 4]}
      />
    ))}
  </Pie>
  <Tooltip />
</PieChart>

      <h3 style={{ marginTop: "20px" }}>Insights</h3>
      <p>Top Spending Category: {topCategory}</p>

      <h3>Transactions</h3>

      <input
        placeholder="Search category"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {role === "admin" && (
        <button onClick={addTransaction}>Add Transaction</button>
      )}

      {filtered.length === 0 && <p>No transactions found</p>}

      {filtered.map(t => (
        <div key={t.id} style={{ border: "1px solid gray", margin: "5px", padding: "5px" }}>
          {t.date} | {t.category} | ₹{t.amount} | {t.type}
        </div>
      ))}
    </div>
  );
}