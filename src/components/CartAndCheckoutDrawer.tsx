import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatINR } from '../data/cakes';
import type { CartItem, OrderRecord } from '../types/bakery';
import { CakeVisual } from './CakeVisual';

interface CartAndCheckoutDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'orderNumber' | 'placedAt' | 'status'>) => OrderRecord;
  onOpenCustomizer: () => void;
}

const FREE_DELIVERY_THRESHOLD = 1500;
const STANDARD_DELIVERY_FEE = 120;

export function CartAndCheckoutDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onOpenCustomizer,
}: CartAndCheckoutDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [deliverySlot, setDeliverySlot] = useState('Afternoon (12 PM – 4 PM)');
  const [paymentMethod, setPaymentMethod] = useState<'UPI / Card' | 'Cash on Delivery'>('UPI / Card');
  const [giftMessage, setGiftMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const amountToFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) return;
    const record = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim() || 'Mumbai',
      postalCode: postalCode.trim(),
      deliveryDate,
      deliverySlot,
      paymentMethod,
      giftMessage: giftMessage.trim() || undefined,
      items,
      subtotal,
      deliveryFee,
      total,
    });
    setConfirmedOrder(record);
    setStep('confirmed');
  }

  function handleCloseAndReset() {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1B0E09]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
    >
      <div className="flex h-full w-full max-w-lg flex-col bg-[#FAF6F0] text-[#26150E] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#26150E]/10 px-6 py-4">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to shopping bag"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#26150E]/8"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <h2 className="font-display text-2xl font-medium text-[#26150E]">
                {step === 'cart'
                  ? 'Your Atelier Bag'
                  : step === 'checkout'
                    ? 'Delivery & Checkout'
                    : 'Order Confirmed'}
              </h2>
              {step === 'cart' && (
                <p className="text-xs text-[#6E4D3B]">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} handcrafted item(s)
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4E3529] hover:bg-[#26150E]/8"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step 1: Shopping Cart */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="border-b border-[#26150E]/8 bg-[#F5EFE6] px-6 py-2.5 text-xs text-[#4E3529]">
                {amountToFree === 0 ? (
                  <span className="font-medium text-[#26150E]">
                    Complimentary chilled courier delivery unlocked.
                  </span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">{formatINR(amountToFree)}</strong> more
                    for complimentary chilled delivery.
                  </span>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#26150E]/15 bg-[#F5EFE6] text-[#6E4D3B]">
                    <ShoppingBag className="h-7 w-7" strokeWidth={1.4} />
                  </div>
                  <p className="font-display mt-4 text-2xl text-[#26150E]">
                    Your bag is empty
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#6E4D3B]">
                    Explore our Belgian chocolate truffles, botanical creations, or
                    craft a bespoke cake in our studio.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-full bg-[#26150E] px-5 py-2.5 text-xs font-medium text-[#F5EFE6]"
                    >
                      Browse Cakes
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCustomizer();
                      }}
                      className="rounded-full border border-[#26150E]/25 px-5 py-2.5 text-xs font-medium text-[#26150E]"
                    >
                      Create Custom Cake
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex gap-4 rounded-2xl border border-[#26150E]/10 bg-[#F5EFE6] p-3.5"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#26150E]/10">
                        <CakeVisual
                          image={item.image}
                          alt={item.name}
                          accentTone={item.accentTone}
                          className="h-full w-full"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-display truncate text-lg font-medium text-[#26150E]">
                              {item.name}
                            </h3>
                            <p className="text-[11px] text-[#6E4D3B]">
                              {item.weight} · {item.dietary}
                            </p>
                            {item.customSummary && (
                              <p className="mt-0.5 text-[11px] text-[#4E3529]">
                                {item.customSummary}
                              </p>
                            )}
                            {item.inscription && (
                              <p className="mt-0.5 text-[11px] italic text-[#8E5F33]">
                                Plaque: &ldquo;{item.inscription}&rdquo;
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#6E4D3B] hover:text-[#26150E]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-[#26150E]/18 bg-[#FAF6F0]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, -1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="tabular-nums w-6 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="tabular-nums text-sm font-semibold text-[#26150E]">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#26150E]/10 bg-[#F5EFE6] px-6 py-5">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#4E3529]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#4E3529]">
                    <span>Chilled Delivery</span>
                    <span className="tabular-nums font-medium">
                      {deliveryFee === 0 ? 'Complimentary' : formatINR(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#26150E]/10 pt-2 text-sm font-semibold text-[#26150E]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">{formatINR(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#26150E] text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#382117]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ananya Sharma"
                  className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98201 44210"
                    className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                  Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, Street, Landmark"
                  className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="400001"
                    className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                    Delivery Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                    Time Window
                  </label>
                  <select
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value)}
                    className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                  >
                    <option>Morning (9 AM – 12 PM)</option>
                    <option>Afternoon (12 PM – 4 PM)</option>
                    <option>Evening (4 PM – 8 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4E3529]">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['UPI / Card', 'Cash on Delivery'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`min-h-[42px] rounded-xl border px-3 text-xs font-medium transition-colors ${
                        paymentMethod === method
                          ? 'border-[#26150E] bg-[#26150E] text-[#F5EFE6]'
                          : 'border-[#26150E]/20 bg-[#F5EFE6] text-[#26150E]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4E3529]">
                  Complimentary Hand-Written Card Note
                </label>
                <input
                  type="text"
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Optional celebration note for the recipient"
                  className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm focus:border-[#26150E] focus:outline-none"
                />
              </div>
            </div>

            <div className="border-t border-[#26150E]/10 bg-[#F5EFE6] px-6 py-4">
              <div className="mb-3 flex items-center justify-between text-sm font-semibold">
                <span>Order Total ({paymentMethod})</span>
                <span className="tabular-nums text-lg">{formatINR(total)}</span>
              </div>
              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#26150E] text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#382117]"
              >
                <span>Place Order · {formatINR(total)}</span>
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmed Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-6">
            <div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-[#8E5F33]" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#8E5F33] uppercase">
                    Order #{confirmedOrder.orderNumber} Confirmed
                  </p>
                  <p className="font-display text-2xl text-[#26150E]">
                    Thank you, {confirmedOrder.customerName}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#26150E]/12 bg-[#F5EFE6] p-4 text-xs">
                <p className="font-semibold text-[#26150E]">Preparation & Delivery</p>
                <p className="mt-1 text-[#4E3529]">
                  Scheduled for <strong>{confirmedOrder.deliveryDate}</strong> ·{' '}
                  {confirmedOrder.deliverySlot}
                </p>
                <p className="mt-1 text-[#6E4D3B]">
                  {confirmedOrder.address}, {confirmedOrder.city} — {confirmedOrder.postalCode}
                </p>
                <p className="mt-1 text-[#6E4D3B]">
                  Payment: {confirmedOrder.paymentMethod}
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#6E4D3B] uppercase">
                  Order Receipt
                </p>
                {confirmedOrder.items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex items-baseline justify-between border-b border-[#26150E]/10 pb-2 text-xs"
                  >
                    <span>
                      {item.quantity}× {item.name} ({item.weight}, {item.dietary})
                    </span>
                    <span className="tabular-nums font-medium">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 text-sm font-semibold text-[#26150E]">
                  <span>Total Paid / Due</span>
                  <span className="tabular-nums">{formatINR(confirmedOrder.total)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseAndReset}
              className="mt-6 min-h-[46px] w-full rounded-full bg-[#26150E] text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase"
            >
              Continue Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
