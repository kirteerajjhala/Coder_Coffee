export default function Contact() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight">Contact</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Tell me what contact form fields and sections you need (e.g. map, social links). I will implement them fully.</p>
        <form className="mt-10 grid gap-6">
          <input className="h-12 rounded-md border border-border bg-background px-4" placeholder="Name"/>
          <input className="h-12 rounded-md border border-border bg-background px-4" placeholder="Email"/>
          <textarea className="min-h-32 rounded-md border border-border bg-background px-4 py-3" placeholder="Message"/>
          <button className="h-12 rounded-md bg-accent px-6 font-semibold text-accent-foreground hover:bg-accent/90">Send</button>
        </form>
      </div>
    </section>
  );
}
