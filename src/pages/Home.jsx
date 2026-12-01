import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import RecentIssues from "../components/RecentIssues";
import PopularBooks from "../components/PopularBooks";
import { stats } from "../data/dashboardData";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1">
        {/* Move the dashboard header here */}
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            <RecentIssues />
            <PopularBooks />
          </section>
        </div>
      </main>
    </div>
  );
}