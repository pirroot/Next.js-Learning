import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col lg:flex-row">
      <aside className="w-full shrink-0 border-b border-border bg-muted/30 lg:w-64 lg:border-b-0 lg:border-e lg:min-h-screen" />
      <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
