export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <aside>
        <h2>News</h2>
        <ul>
          <li>News 1</li>
          <li>News 2</li>
          <li>News 3</li>
        </ul>
      </aside>
      <section>
        <h2>News</h2>
        <p>News content</p>
        {children}
      </section>
    </>
  );
}
