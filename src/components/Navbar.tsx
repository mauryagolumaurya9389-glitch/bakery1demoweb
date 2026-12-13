import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenOrders: () => void;
  ordersCount: number;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Cakes', href: '#cakes' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenOrders,
  ordersCount,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#26150E]/8 bg-[#F5EFE6]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-semibold tracking-[0.14em] text-[#26150E] whitespace-nowrap shrink-0 sm:text-[26px]"
        >
          CAKÉ
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-xs font-medium tracking-[0.14em] text-[#382117] uppercase transition-colors hover:text-[#26150E] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#26150E] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Action zone */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {ordersCount > 0 && (
            <button
              type="button"
              onClick={onOpenOrders}
              className="hidden rounded-full border border-[#26150E]/20 px-3.5 py-1.5 text-xs font-medium text-[#26150E] transition-colors hover:bg-[#26150E] hover:text-[#F5EFE6] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Orders ({ordersCount})
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search cakes"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#26150E] transition-colors hover:bg-[#26150E]/8"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="relative flex h-10 items-center gap-2 rounded-full bg-[#26150E] px-4 text-xs font-medium tracking-wide text-[#F5EFE6] transition-transform duration-150 hover:bg-[#382117] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.7} />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums font-semibold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#26150E] transition-colors hover:bg-[#26150E]/8 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#26150E]/10 bg-[#FAF6F0] px-5 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#26150E]/8 text-sm font-medium tracking-[0.12em] text-[#26150E] uppercase"
              >
                {link.label}
              </a>
            ))}
            {ordersCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOrders();
                }}
                className="flex min-h-[44px] items-center text-left text-sm font-medium tracking-[0.12em] text-[#A67B4D] uppercase"
              >
                My Orders ({ordersCount})
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
