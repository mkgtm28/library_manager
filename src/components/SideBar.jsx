const menuItems = [
  { label: "Dashboard", icon: "▦", active: true },
  { label: "Books", icon: "▤" },
  { label: "Students", icon: "♙" },
  { label: "Issue book", icon: "↗" },
  { label: "Return book", icon: "↙" },
  { label: "Issue records", icon: "◷" },
];

export default function Sidebar() {
  return (
    <aside className="flex w-full shrink-0 flex-col bg-slate-950 px-5 py-6 text-slate-300 md:min-h-screen md:w-64">
      {/* App name and logo */}
      <a href="/" className="mb-10 flex items-center gap-3 px-2">
        <span className="grid size-10 place-items-center rounded-xl bg-indigo-500 text-xl text-white">
          ▤
        </span>

        <span>
          <span className="block font-semibold text-white">Page & Co.</span>
          <span className="text-xs text-slate-400">Library workspace</span>
        </span>
      </a>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav
        className="flex gap-1 overflow-x-auto md:flex-col"
        aria-label="Main navigation"
      >
        {menuItems.map((item) => (
          <a
            key={item.label}
            href="#"
            aria-current={item.active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
              item.active
                ? "bg-indigo-500/15 font-medium text-indigo-300"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="w-5 text-center" aria-hidden="true">
              {item.icon}
            </span>
            {item.label}
          </a>
        ))}
      </nav>

      {/* Bottom help card */}
      <div className="mt-auto hidden rounded-xl border border-slate-800 bg-slate-900 p-4 md:block">
        <p className="text-sm font-medium text-white">Need a hand?</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Keep your catalogue and borrowing records up to date.
        </p>
        <button
          type="button"
          className="mt-3 text-xs font-semibold text-indigo-300 hover:text-indigo-200"
        >
          View quick guide →
        </button>
      </div>

      {/* Signed-in user */}
      <div className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-5">
        <div className="grid size-9 place-items-center rounded-full bg-slate-700 text-sm font-semibold text-white">
          JD
        </div>
        <div>
          <p className="text-sm font-medium text-white">Jamie Dawson</p>
          <p className="text-xs text-slate-500">Librarian</p>
        </div>
      </div>
    </aside>
  );
}