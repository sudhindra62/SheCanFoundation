import { Link, useLocation } from "wouter";
import { Leaf } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 pt-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto backdrop-blur-md bg-surface-900/40 border border-surface-700/50 rounded-2xl shadow-xl shadow-black/10">
        <div className="flex justify-between items-center h-16 px-6">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="bg-brand-500/20 w-10 h-10 rounded-xl border border-brand-500/30 group-hover:bg-brand-500/30 transition-colors flex items-center justify-center overflow-hidden relative">
                <Leaf className="w-5 h-5 text-brand-400 absolute" id="fallback-icon" />
                <img 
                  src="/logo.png" 
                  alt="Logo" 
                  className="w-full h-full object-cover relative z-10"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  onLoad={(e) => {
                    const fallback = document.getElementById('fallback-icon');
                    if (fallback) fallback.style.display = 'none';
                  }}
                />
              </div>
              <span className="font-serif font-bold text-xl text-white tracking-wide">
                She Can Foundation
              </span>
            </div>
          </Link>
          
          <nav className="flex items-center gap-2">
            <Link href="/">
              <span className={`text-sm font-medium cursor-pointer transition-all px-4 py-2 rounded-xl ${
                location === "/" 
                  ? "bg-white/10 text-white shadow-inner" 
                  : "text-surface-300 hover:text-white hover:bg-white/5"
              }`}>
                Home
              </span>
            </Link>
            <Link href="/certificate">
              <span className={`text-sm font-medium cursor-pointer transition-all px-4 py-2 rounded-xl ${
                location === "/certificate" 
                  ? "bg-white/10 text-white shadow-inner" 
                  : "text-surface-300 hover:text-white hover:bg-white/5"
              }`}>
                Certification
              </span>
            </Link>
            <Link href="/admin">
              <span className={`text-sm font-medium cursor-pointer transition-all px-4 py-2 rounded-xl ${
                location.startsWith("/admin") 
                  ? "bg-brand-500/20 text-brand-300 border border-brand-500/30" 
                  : "text-surface-300 hover:text-white hover:bg-white/5 border border-transparent"
              }`}>
                Admin Portal
              </span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
