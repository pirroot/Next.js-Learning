export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <aside></aside>
      {children}
    </section>
  );
}
