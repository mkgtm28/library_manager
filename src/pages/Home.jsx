const stats = [
  { label: "Total books", value: "1,284" },
  { label: "Members", value: "346" },
  { label: "Books borrowed", value: "89" },
  { label: "Overdue", value: "7" },
];

const recentLoans = [
  { title: "The Hobbit", member: "Maya Patel", dueDate: "Nov 12, 2026" },
  { title: "Dune", member: "Arjun Shah", dueDate: "Nov 14, 2026" },
  { title: "Pride and Prejudice", member: "Sara Khan", dueDate: "Nov 16, 2026" },
];

function StatCard({ label, value }) {
  return (
    <article className="stat-card">
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

function RecentLoans() {
  return (
    <section className="panel">
      <h2>Recent loans</h2>
      <ul className="loan-list">
        {recentLoans.map((loan) => (
          <li key={`${loan.title}-${loan.member}`}>
            <div>
              <strong>{loan.title}</strong>
              <span>Borrowed by {loan.member}</span>
            </div>
            <span>Due {loan.dueDate}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="dashboard">
      <header className="page-header">
        <div>
          <p className="eyebrow">LIBRARY OVERVIEW</p>
          <h1>Dashboard</h1>
          <p>Welcome back. Here’s what’s happening in your library.</p>
        </div>
        <button type="button">＋ Add a book</button>
      </header>

      <section className="stats-grid" aria-label="Library statistics">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <RecentLoans />
    </main>
  );
}