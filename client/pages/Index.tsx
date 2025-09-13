import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import { useRef, MouseEvent } from "react";

const assets = {
  tumbler:
    "https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F03b8e9c9b061497d9781e6afa3b373ff?format=webp&width=1200",
  world:
    "https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2Fcca6909494674a0e876bf4076415be63?format=webp&width=800",
};

export default function Index() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  // Parallax + 3D tilt based on pointer position
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const rotY = useTransform(sx, [-200, 200], [-8, 8]);
  const rotX = useTransform(sy, [-200, 200], [8, -8]);
  const parallaxX = useTransform(sx, [-200, 200], [-15, 15]);
  const parallaxY = useTransform(sy, [-200, 200], [-10, 10]);

  const yCup = useSpring(useTransform(scrollYProgress, [0, 1], [0, -120]), { stiffness: 120, damping: 20 });
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 35]);
  const bigTextY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const ringX = useTransform(sx, [-200, 200], [-8, 8]);
  const ringY = useTransform(sy, [-200, 200], [-6, 6]);

  const spotlight = useMotionTemplate`radial-gradient(350px circle at ${sx}px ${sy}px, rgba(251,191,36,0.18), transparent 60%)`;

  // Magnetic CTA
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const onBtnMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    btnX.set((e.clientX - rect.left - rect.width / 2) / 8);
    btnY.set((e.clientY - rect.top - rect.height / 2) / 8);
  };
  const onBtnLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set(e.clientX - rect.left - rect.width / 2);
    my.set(e.clientY - rect.top - rect.height / 2);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const heading = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.08, duration: 0.6, ease: "easeOut" } },
  } as const;
  const word = { hidden: { y: 24, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.6 } } } as const;

  return (
    <div className="relative isolate">
      {/* Floating social rail trigger */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        className="fixed right-4 top-4 z-40 hidden rounded-md bg-accent px-3 py-2 font-semibold text-accent-foreground shadow md:block"
        onClick={() => document.getElementById("social-rail")?.classList.toggle("!translate-x-0")}
      >
        Menu
      </motion.button>
      {/* Social rail */}
      <aside id="social-rail" className="pointer-events-none fixed right-0 top-0 z-30 h-full w-20 translate-x-full bg-gradient-to-b from-amber-500 to-amber-700 text-white transition-transform duration-500 md:pointer-events-auto">
        <div className="flex h-full flex-col items-center justify-center gap-8">
          <a href="#" className="rounded-full border border-white/40 p-2 opacity-90 transition hover:opacity-100"><svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='currentColor' viewBox='0 0 24 24'><path d='M22.46 6c-.77.35-1.6.58-2.46.69a4.26 4.26 0 0 0 1.88-2.35 8.46 8.46 0 0 1-2.7 1.03 4.24 4.24 0 0 0-7.23 3.87A12.05 12.05 0 0 1 3.15 4.6a4.24 4.24 0 0 0 1.31 5.65 4.2 4.2 0 0 1-1.92-.53v.05a4.24 4.24 0 0 0 3.4 4.16 4.26 4.26 0 0 1-1.91.07 4.24 4.24 0 0 0 3.96 2.95A8.5 8.5 0 0 1 2 19.54a12 12 0 0 0 6.5 1.9c7.8 0 12.07-6.46 12.07-12.07 0-.18-.01-.36-.02-.54A8.63 8.63 0 0 0 22.46 6z'/></svg></a>
          <a href="#" className="rounded-full border border-white/40 p-2 opacity-90 transition hover:opacity-100"><svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='currentColor' viewBox='0 0 24 24'><path d='M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.41 3.6 8.06 8.32 8.9v-6.29H8.9v-2.61h1.46V9.41c0-1.44.86-2.25 2.18-2.25.63 0 1.29.11 1.29.11v1.42h-.73c-.72 0-.94.45-.94.9v1.08h1.6l-.26 2.61h-1.34v6.29c4.72-.84 8.32-4.49 8.32-8.9 0-5.5-4.46-9.96-9.96-9.96z'/></svg></a>
          <a href="#" className="rounded-full border border-white/40 p-2 opacity-90 transition hover:opacity-100"><svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='currentColor' viewBox='0 0 24 24'><path d='M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 2 .25 2.5.42.6.23 1 .5 1.5.98.49.49.75.87.98 1.5.17.46.36 1.26.42 2.46.07 1.3.07 1.7.07 4.89s0 3.6-.07 4.9c-.06 1.2-.25 2-.42 2.5-.23.6-.5 1-.98 1.5-.49.49-.87.75-1.5.98-.46.17-1.26.36-2.46.42-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-2-.25-2.5-.42-.6-.23-1-.5-1.5-.98-.49-.49-.75-.87-.98-1.5-.17-.46-.36-1.26-.42-2.46C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-2 .42-2.5.23-.6.5-1 .98-1.5.49-.49.87-.75 1.5-.98.46-.17 1.26-.36 2.46-.42C8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7 .07 5.7.13 4.7.32 3.9.62c-.9.35-1.6.82-2.3 1.51C.82 2.82.35 3.52 0 4.42c-.3.8-.49 1.8-.55 3.11C-.62 8.86-.62 9.27-.62 12s0 3.14.07 4.47c.06 1.31.25 2.31.55 3.11.35.9.82 1.6 1.51 2.29.69.69 1.39 1.16 2.29 1.51.8.3 1.8.49 3.11.55C8.73 24.62 9.14 24.62 12 24.62s3.27 0 4.6-.07c1.31-.06 2.31-.25 3.11-.55.9-.35 1.6-.82 2.29-1.51.69-.69 1.16-1.39 1.51-2.29.3-.8.49-1.8.55-3.11.07-1.33.07-1.74.07-4.47s0-3.14-.07-4.47c-.06-1.31-.25-2.31-.55-3.11-.35-.9-.82-1.6-1.51-2.29-.69-.69-1.39-1.16-2.29-1.51-.8-.3-1.8-.49-3.11-.55C15.27-.62 14.86-.62 12-.62z'/><path d='M12 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84m0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4Z'/></svg></a>
        </div>
      </aside>

      <section ref={sectionRef} className="relative min-h-[92vh] overflow-hidden">
        {/* Spotlight follows cursor */}
        <motion.div aria-hidden style={{ background: spotlight }} className="pointer-events-none absolute inset-0 -z-10 mix-blend-overlay" />
        {/* Split background */}
        <div className="pointer-events-none absolute inset-0 -z-20 grid grid-cols-2">
          <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="bg-[hsl(216,22%,12%)]" />
          <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="bg-[hsl(216,16%,18%)]" />
        </div>
        {/* Subtle giant text */}
        <motion.div style={{ y: bigTextY }} className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-5">
          <div className="select-none text-[14vw] font-extrabold tracking-tight text-foreground">BLVCK</div>
        </motion.div>

        <div ref={heroRef} onMouseMove={onMove} onMouseLeave={onLeave} className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-24 lg:px-8">
          <div>
            <motion.h1 variants={heading} initial="hidden" animate="show" className="text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
              <motion.span variants={word} className="block text-primary">Blvck</motion.span>
              <motion.span variants={word} className="block text-primary">Tumbler</motion.span>
            </motion.h1>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }} className="mt-10 max-w-lg rounded-xl bg-secondary/40 p-6 shadow-lg ring-1 ring-inset ring-black/10">
              <h3 className="text-xl font-semibold">Black Lifestyle Lovers,</h3>
              <p className="mt-2 text-sm text-muted-foreground">Premium matte black insulated tumbler. Built for makers. Keeps your brew hot for 12h or iced for 24h.</p>
            </motion.div>
          </div>

          {/* Center product */}
          <div className="relative flex items-center justify-center">
            <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease: "easeOut" }} className="relative">
              <motion.div
                className="absolute right-0 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 translate-x-10 rounded-full md:translate-x-20"
                style={{ x: ringX, y: ringY, scale: ringScale, rotate: ringRotate, background: "radial-gradient(circle at 50% 50%, hsl(38,90%,52%) 0%, hsl(38,90%,38%) 45%, transparent 55%)", filter: "blur(2px)" }}
                animate={{ boxShadow: ["0 0 0 0 rgba(0,0,0,0.35)", "0 35px 120px 0 rgba(0,0,0,0.55)", "0 0 0 0 rgba(0,0,0,0.35)"] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              />
              <motion.img src={assets.tumbler} alt="Blvck Tumbler" style={{ y: yCup, x: parallaxX, rotateX: rotX, rotateY: rotY, transformPerspective: 900 }} whileHover={{ rotateZ: -2, scale: 1.02 }} transition={{ type: "spring", stiffness: 150, damping: 12 }} className="relative z-10 w-[70%] max-w-md drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] md:w-[80%]" />
            </motion.div>
          </div>
        </div>

        {/* Right info card */}
        <div className="mx-auto -mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <div className="hidden lg:block"></div>
            <motion.div initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6 }} className="rounded-xl bg-secondary/40 p-6 shadow-lg ring-1 ring-inset ring-black/10">
              <h3 className="text-xl font-semibold">Blvck Tumbler</h3>
              <p className="mt-2 text-sm text-muted-foreground">Stainless steel body, vacuum sealed, soft-touch coating. Limited run. Ships worldwide.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fresh & Tasty coffee */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h3 className="text-center text-3xl font-extrabold">Fresh and <span className="text-accent">Tasty</span> coffee</h3>
          <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">Choose your favorite style. Smooth animations on hover, same as reference.</p>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Black Coffee", img: "https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F6d6c9ec7f7584e86910e08819f57e9f2?format=webp&width=800" },
              { title: "Hot Coffee", img: "https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F79aaa660f29c421aa6b98f2d1e568425?format=webp&width=800" },
              { title: "Cold Coffee", img: "https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F6d6c9ec7f7584e86910e08819f57e9f2?format=webp&width=800" },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="group rounded-2xl bg-card p-8 text-center shadow-lg ring-1 ring-border/40"
              >
                <img src={c.img} alt={c.title} className="mx-auto h-40 w-auto drop-shadow-xl" />
                <h4 className="mt-6 text-lg font-semibold text-amber-400">{c.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Order from anywhere */}
      <section className="bg-white text-slate-900">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h3 className="text-3xl font-extrabold">Buy our products from anywhere</h3>
            <form className="mt-6 grid grid-cols-2 gap-4">
              <input placeholder="Name" className="col-span-2 h-12 rounded-md border px-4 sm:col-span-1" />
              <input placeholder="Email" className="col-span-2 h-12 rounded-md border px-4 sm:col-span-1" />
              <input placeholder="Country" className="col-span-2 h-12 rounded-md border px-4 sm:col-span-1" />
              <input placeholder="Zipcode" className="col-span-2 h-12 rounded-md border px-4 sm:col-span-1" />
              <div onMouseMove={onBtnMove} onMouseLeave={onBtnLeave} className="relative col-span-2 mt-2">
                <motion.button style={{ x: btnX, y: btnY }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="h-12 w-full rounded-md bg-gradient-to-r from-amber-500 to-amber-700 font-semibold text-white shadow-lg shadow-amber-700/30">
                  Order Now
                </motion.button>
              </div>
            </form>
          </div>
          <div className="relative">
            <img src="https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2Fcca6909494674a0e876bf4076415be63?format=webp&width=800" alt="World map" className="mx-auto w-3/4 opacity-60" />
          </div>
        </motion.div>
      </section>

      {/* Download app */}
      <section className="bg-muted/20">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-white text-slate-900 shadow">
            <div className="grid grid-cols-1 items-center lg:grid-cols-2">
              <div className="relative hidden h-full lg:block">
                <img src="https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F9544468bd2f74a9d9c959000937f3b03?format=webp&width=1200" alt="Keyboard coffee" className="h-full w-full object-cover" />
              </div>
              <div className="p-10">
                <h3 className="text-3xl font-extrabold">Download the app</h3>
                <p className="mt-2 text-slate-600">Track orders and rewards. Available on iOS and Android.</p>
                <div className="mt-6 flex items-center gap-4">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F51d1401d173d48c088718608e30ba143?format=webp&width=400" alt="App Store" className="h-12" />
                  <img src="https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F8d8782fb4d57487aa057d8964c61f829?format=webp&width=400" alt="Google Play" className="h-12" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Secondary section from hero */}
      <section className="border-t border-border/40 bg-[hsl(216,16%,18%)]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <motion.div initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl font-extrabold tracking-tight">Crafted for code and coffee</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">From desk to daily commute—your coffee stays at the perfect temp. Tap Products to see more, or tell me what sections you want.</p>
          </motion.div>
          <div className="relative">
            <img src={assets.world} alt="World map" className="opacity-60" />
          </div>
        </div>
      </section>
    </div>
  );
}
