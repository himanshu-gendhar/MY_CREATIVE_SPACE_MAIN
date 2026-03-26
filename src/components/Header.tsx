import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Header() {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-16 px-4 md:px-8">
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <h1 className="text-xl md:text-2xl font-display font-bold tracking-tight text-foreground">
          MAISON
        </h1>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Shop</a>
          <a href="#" className="hover:text-foreground transition-colors">New Arrivals</a>
          <a href="#" className="hover:text-foreground transition-colors">Collections</a>
          <a href="#" className="hover:text-foreground transition-colors">About</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Search">
            <Search size={20} />
          </button>
          <button
            className="relative text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
          >
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-3 text-sm font-medium text-muted-foreground animate-fade-in">
          <a href="#" className="hover:text-foreground transition-colors py-1">Shop</a>
          <a href="#" className="hover:text-foreground transition-colors py-1">New Arrivals</a>
          <a href="#" className="hover:text-foreground transition-colors py-1">Collections</a>
          <a href="#" className="hover:text-foreground transition-colors py-1">About</a>
        </nav>
      )}
    </header>
  );
}
