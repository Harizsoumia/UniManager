import { GraduationCap } from "lucide-react";
type NavLink = { name: string; href: string };

export default function Header({ navLinks }: { navLinks: NavLink[] }) {
  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-sm transition-all duration-300 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              <div className="flex items-center gap-2">
                <GraduationCap className="text-blue-600" size={32} />
                <span className="text-2xl font-bold text-blue-600">
                  Uni<span className="font-normal">Manager</span>
                </span>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative text-black hover:text-blue-600 px-3 py-2 font-medium uppercase transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
          <div className="hidden sm:block text-sm text-slate-500"></div>
        </div>
      </div>
    </header>
  );
}
