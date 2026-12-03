export default function NewsLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">News</h2>
      </header>
      <section className="flex-1 w-full space-y-6">
        {children}
        {modal}
      </section>
    </div>
  );
}
