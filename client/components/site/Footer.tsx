export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-gradient-to-r from-amber-500 to-amber-700 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-extrabold tracking-widest">CODERS CAFE</p>
          <p className="mt-2 text-sm/6 opacity-90">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam dolores.</p>
          <p className="mt-4 text-sm/6 opacity-90">+91 123-456-7890</p>
          <p className="text-sm/6 opacity-90">Noida, Uttar Pradesh</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm/6 opacity-90">
            <li><a href="/">Home</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider">Follow Us</h4>
          <div className="mt-3 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30">f</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30">x</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30">i</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30">g</span>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider">Payment Methods</h4>
          <img src="https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F762475c3ccd64595b05dcd3f933261e5?format=webp&width=800" alt="Payments" className="mt-3 h-8 w-auto"/>
          <div className="mt-6 flex items-center gap-3">
            <img src="https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F51d1401d173d48c088718608e30ba143?format=webp&width=400" alt="App Store" className="h-10 w-auto"/>
            <img src="https://cdn.builder.io/api/v1/image/assets%2F532ae4cc3fc54128a281e09a0835de17%2F8d8782fb4d57487aa057d8964c61f829?format=webp&width=400" alt="Google Play" className="h-10 w-auto"/>
          </div>
        </div>
      </div>
      <div className="bg-black/15 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 text-xs opacity-90 sm:px-6 lg:px-8">
          <p>Copyright © {new Date().getFullYear()} Company Name. All rights reserved.</p>
          <p className="hidden md:block">Built with React, TailwindCSS, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
