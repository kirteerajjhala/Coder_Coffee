export default function Products() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight">Products</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">This page is a placeholder. Tell me what sections and products you want and I will build them pixel-perfect.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({length:6}).map((_,i)=> (
            <div key={i} className="overflow-hidden">
              <div className="rounded-xl border border-border/50 bg-secondary/20 p-6 transition-transform will-change-transform">
                <div className="aspect-[4/3] rounded-lg bg-muted/30" />
                <div className="mt-4 h-4 w-2/3 rounded bg-muted/40"/>
                <div className="mt-2 h-4 w-1/3 rounded bg-muted/40"/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
