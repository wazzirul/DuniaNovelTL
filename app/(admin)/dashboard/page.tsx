export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Selamat datang di Admin Panel</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="p-6 rounded-xl border border-border bg-card">
          <div className="text-sm font-medium text-muted-foreground">
            Total Novels
          </div>
          <div className="text-3xl font-bold mt-2">0</div>
        </div>

        <div className="p-6 rounded-xl border border-border bg-card">
          <div className="text-sm font-medium text-muted-foreground">
            Total Chapters
          </div>
          <div className="text-3xl font-bold mt-2">0</div>
        </div>

        <div className="p-6 rounded-xl border border-border bg-card">
          <div className="text-sm font-medium text-muted-foreground">
            Total Views
          </div>
          <div className="text-3xl font-bold mt-2">0</div>
        </div>
      </div>

      <div className="p-6 rounded-xl border border-border bg-card">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <p className="text-sm text-muted-foreground">
          No recent activity yet. Start by adding your first novel!
        </p>
      </div>
    </div>
  );
}
