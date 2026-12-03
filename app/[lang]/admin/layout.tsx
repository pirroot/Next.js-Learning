import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex min-h-screen w-full flex-col bg-background lg:flex-row">
      <aside className="w-full shrink-0 border-b border-border bg-muted/30 lg:w-64 lg:border-b-0 lg:border-e lg:min-h-screen">
        <div className="sticky top-0 flex flex-col gap-1 p-4">
          <h2 className="mb-3 px-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Admin
          </h2>
          <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
            <Link
              href="/admin"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/news"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              News
            </Link>
            <Link
              href="/admin/users"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              Users
            </Link>
            <Link
              href="/admin/settings"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              Settings
            </Link>
          </nav>
        </div>
      </aside>

      <div className="w-full flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
    </section>
  );
}
