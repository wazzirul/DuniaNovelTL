import Link from "next/link";
import { MagnifyingGlass, User, List } from "@phosphor-icons/react/dist/ssr";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary">
              <span className="text-2xl font-bold text-white">N</span>
            </div>
            <span className="hidden md:inline-block font-bold text-xl">
              Indo Novel
            </span>
          </Link>

          {/* Search Bar - Hidden on mobile, shown on tablet+ */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <MagnifyingGlass
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={20}
              />
              <input
                type="search"
                placeholder="Cari novel..."
                className="w-full h-10 pl-10 pr-4 rounded-full bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Right side - Auth & Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Mobile search icon */}
            <button className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors">
              <MagnifyingGlass size={24} className="text-foreground" />
            </button>

            {/* Auth Button */}
            <Link
              href="/login"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground transition-colors"
            >
              <User size={20} weight="bold" />
              <span className="hidden sm:inline">Masuk</span>
            </Link>

            {/* Mobile menu button */}
            <button className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors">
              <List size={24} className="text-foreground" />
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="md:hidden pb-4">
          <div className="relative w-full">
            <MagnifyingGlass
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={20}
            />
            <input
              type="search"
              placeholder="Cari novel..."
              className="w-full h-10 pl-10 pr-4 rounded-full bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
