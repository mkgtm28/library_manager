const issues = [
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    student: "Aarav Sharma",
    dueDate: "Dec 08, 2026",
    status: "On time",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    student: "Mia Patel",
    dueDate: "Dec 03, 2026",
    status: "Due soon",
  },
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    student: "Rohan Mehta",
    dueDate: "Nov 29, 2026",
    status: "Overdue",
  },
];

const statusStyles = {
  "On time": "bg-emerald-50 text-emerald-700",
  "Due soon": "bg-amber-50 text-amber-700",
  Overdue: "bg-rose-50 text-rose-700",
};

export default function RecentIssues() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-semibold text-slate-900">Recent issues</h2>
          <p className="mt-1 text-xs text-slate-500">
            Latest books borrowed by students
          </p>
        </div>

        <a
          href="#"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          View all
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3 font-medium">Book</th>
              <th className="px-5 py-3 font-medium">Student</th>
              <th className="px-5 py-3 font-medium">Due date</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {issues.map((issue) => (
              <tr
                key={`${issue.title}-${issue.student}`}
                className="hover:bg-slate-50/70"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-800">{issue.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{issue.author}</p>
                </td>

                <td className="px-5 py-4 text-slate-600">{issue.student}</td>
                <td className="px-5 py-4 text-slate-600">{issue.dueDate}</td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      statusStyles[issue.status]
                    }`}
                  >
                    {issue.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}