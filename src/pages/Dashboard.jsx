function Dashboard() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-6">
        Financial Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl shadow">
          <h2>Total Savings</h2>
          <p className="text-2xl font-bold">₹50,000</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2>Monthly Expense</h2>
          <p className="text-2xl font-bold">₹15,000</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2>ETF Growth</h2>
          <p className="text-2xl font-bold text-green-600">
            +12%
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;