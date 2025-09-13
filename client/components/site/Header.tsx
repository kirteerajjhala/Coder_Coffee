import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-50 border-b border-border/40 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-extrabold tracking-widest text-lg">
          <span className="text-accent">CODERS</span>{" "}
          <span className="text-foreground">COFFEE</span>
          <span className="text-foreground">.</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={({isActive})=>`text-sm uppercase tracking-wide hover:text-accent transition ${isActive?"text-accent":"text-foreground/80"}`}>Home</NavLink>
          <NavLink to="/products" className={({isActive})=>`text-sm uppercase tracking-wide hover:text-accent transition ${isActive?"text-accent":"text-foreground/80"}`}>Products</NavLink>
          <NavLink to="/contact" className={({isActive})=>`text-sm uppercase tracking-wide hover:text-accent transition ${isActive?"text-accent":"text-foreground/80"}`}>Contact</NavLink>
        </nav>
        <button aria-label="Menu" onClick={()=>setOpen(v=>!v)} className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-border/50">
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-foreground"></span>
            <span className="block h-0.5 w-5 bg-foreground"></span>
            <span className="block h-0.5 w-5 bg-foreground"></span>
          </div>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/40">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6 lg:px-8">
            <NavLink onClick={()=>setOpen(false)} to="/" className="py-2 text-foreground/90 hover:text-accent">Home</NavLink>
            <NavLink onClick={()=>setOpen(false)} to="/products" className="py-2 text-foreground/90 hover:text-accent">Products</NavLink>
            <NavLink onClick={()=>setOpen(false)} to="/contact" className="py-2 text-foreground/90 hover:text-accent">Contact</NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
