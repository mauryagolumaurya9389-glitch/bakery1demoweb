import React, { useMemo, useState } from 'react';
import { PackageCheck, Search, X } from 'lucide-react';
import { CAKES_CATALOG, formatINR } from '../data/cakes';
import type { CakeProduct, OrderRecord } from '../types/bakery';
import { CakeVisual } from './CakeVisual';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCake: (cake: CakeProduct) => void;
}

export function SearchModal({ isOpen, onClose, onSelectCake }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CAKES_CATALOG;
    return CAKES_CATALOG.filter(
      (cake) =>
        cake.name.toLowerCase().includes(q) ||
        cake.category.toLowerCase().includes(q) ||
        cake.shortDescription.toLowerCase().includes(q) ||
        cake.flavorNotes.some((n) => n.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1B0E09]/65 p-4 pt-16 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search Cakes"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#26150E]/15 bg-[#FAF6F0] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#26150E]/10 px-5 py-4">
          <Search className="h-5 w-5 text-[#6E4D3B]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chocolate truffle, vanilla bean, strawberry, red velvet..."
            className="flex-1 bg-transparent text-sm text-[#26150E] placeholder:text-[#8C705F] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4E3529] hover:bg-[#26150E]/8"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] divide-y divide-[#26150E]/8 overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#6E4D3B]">
              No cakes matched &ldquo;{query}&rdquo;. Try Chocolate, Vanilla, or Berry.
            </p>
          ) : (
            results.map((cake) => (
              <button
                key={cake.id}
                type="button"
                onClick={() => {
                  onSelectCake(cake);
                  onClose();
                }}
                className="flex w-full items-center gap-4 rounded-2xl p-3 text-left transition-colors hover:bg-[#F5EFE6]"
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#26150E]/10">
                  <CakeVisual
                    image={cake.image}
                    alt={cake.name}
                    accentTone={cake.accentTone}
                    className="h-full w-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-medium text-[#26150E]">
                    {cake.name}
                  </p>
                  <p className="truncate text-xs text-[#6E4D3B]">
                    {cake.category} · {cake.flavorNotes.join(' · ')}
                  </p>
                </div>
                <span className="tabular-nums text-sm font-semibold text-[#26150E]">
                  {formatINR(cake.basePrice)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface OrdersModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  onClose: () => void;
}

export function OrdersModal({ isOpen, orders, onClose }: OrdersModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B0E09]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="My Orders"
    >
      <div className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#26150E]/15 bg-[#FAF6F0] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#26150E]/10 px-6 py-4">
          <h2 className="font-display text-2xl font-medium text-[#26150E]">
            Your Atelier Orders
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close orders modal"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4E3529] hover:bg-[#26150E]/8"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {orders.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#6E4D3B]">
              You have not placed any orders yet.
            </p>
          ) : (
            orders.map((order) => (
              <div
                key={order.orderNumber}
                className="rounded-2xl border border-[#26150E]/12 bg-[#F5EFE6] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PackageCheck className="h-4 w-4 text-[#8E5F33]" />
                    <span className="text-xs font-semibold tracking-wider text-[#26150E] uppercase">
                      Order #{order.orderNumber}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#8E5F33]">
                    {order.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#6E4D3B]">
                  Delivery: {order.deliveryDate} · {order.deliverySlot} · {order.paymentMethod}
                </p>
                <div className="mt-3 space-y-1 border-t border-[#26150E]/10 pt-2.5 text-xs text-[#382117]">
                  {order.items.map((item) => (
                    <div key={item.cartKey} className="flex justify-between">
                      <span>
                        {item.quantity}× {item.name} ({item.weight})
                      </span>
                      <span className="tabular-nums font-medium">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 flex justify-between border-t border-[#26150E]/10 pt-2 text-sm font-semibold text-[#26150E]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatINR(order.total)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
