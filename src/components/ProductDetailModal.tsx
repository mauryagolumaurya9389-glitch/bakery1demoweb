import React, { useState } from 'react';
import { Check, Minus, Plus, SlidersHorizontal, X } from 'lucide-react';
import {
  WEIGHT_SERVINGS,
  calculateCakePrice,
  formatINR,
} from '../data/cakes';
import type { CakeProduct, DietaryOption, WeightOption } from '../types/bakery';
import { CakeVisual } from './CakeVisual';

interface ProductDetailModalProps {
  cake: CakeProduct | null;
  onClose: () => void;
  onAddToCart: (
    cake: CakeProduct,
    weight: WeightOption,
    dietary: DietaryOption,
    quantity: number,
    inscription?: string
  ) => void;
  onCustomizeCake: (cake: CakeProduct) => void;
}

const WEIGHTS: WeightOption[] = ['500g', '1 kg', '1.5 kg', '2 kg'];

export function ProductDetailModal({
  cake,
  onClose,
  onAddToCart,
  onCustomizeCake,
}: ProductDetailModalProps) {
  const [weight, setWeight] = useState<WeightOption>('1 kg');
  const [dietary, setDietary] = useState<DietaryOption>('Classic');
  const [quantity, setQuantity] = useState(1);
  const [inscription, setInscription] = useState('');
  const [added, setAdded] = useState(false);

  if (!cake) return null;

  const unitPrice = calculateCakePrice(cake.basePrice, weight, dietary);

  function handleAdd() {
    if (!cake) return;
    onAddToCart(cake, weight, dietary, quantity, inscription.trim() || undefined);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B0E09]/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#26150E]/15 bg-[#FAF6F0] shadow-2xl lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF6F0]/90 text-[#26150E] shadow-xs transition-colors hover:bg-[#26150E] hover:text-[#F5EFE6]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Image & Layer Notes */}
        <div className="bg-[#EFE7DC] p-6 sm:p-8 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#26150E]/10 bg-[#FAF6F0]">
            <CakeVisual
              image={cake.image}
              alt={cake.name}
              accentTone={cake.accentTone}
              showPedestal
              className="aspect-square w-full"
            />
          </div>

          <div className="mt-6 space-y-2.5">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#6E4D3B] uppercase">
              Layer Architecture
            </p>
            {cake.layers.map((layer, idx) => (
              <div
                key={layer.name}
                className="flex items-baseline justify-between border-b border-[#26150E]/10 pb-2 text-xs"
              >
                <span className="font-semibold text-[#26150E]">
                  0{idx + 1}. {layer.name}
                </span>
                <span className="text-[#6E4D3B]">{layer.note}</span>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#6E4D3B] uppercase">
              Key Ingredients & Allergens
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4E3529]">
              {cake.ingredients.join(' · ')}
            </p>
            <p className="mt-2 text-[11px] text-[#8E5F33]">
              Contains: {cake.allergens.join(', ')}
            </p>
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#8E5F33] uppercase">
              {cake.category} · {cake.prepHours}h Fresh Prep
            </p>
            <h2
              id="pdp-title"
              className="font-display mt-1 text-3xl font-normal text-[#26150E] sm:text-4xl"
            >
              {cake.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#5C3D2E]">{cake.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#4E3529]">
              {cake.fullDescription}
            </p>

            {/* Flavor notes */}
            <p className="mt-3 text-xs text-[#6E4D3B]">
              Notes: {cake.flavorNotes.join(' · ')}
            </p>

            {/* Weight Selector */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-xs text-[#6E4D3B]">
                <span className="font-semibold tracking-wider uppercase">Weight</span>
                <span>{WEIGHT_SERVINGS[weight]}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {WEIGHTS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeight(w)}
                    className={`min-h-[40px] rounded-full border text-xs font-medium transition-colors ${
                      weight === w
                        ? 'border-[#26150E] bg-[#26150E] text-[#F5EFE6]'
                        : 'border-[#26150E]/20 bg-[#F5EFE6] text-[#26150E] hover:border-[#26150E]/45'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* Dietary Preference */}
            <div className="mt-4">
              <span className="mb-2 block text-xs font-semibold tracking-wider text-[#6E4D3B] uppercase">
                Recipe Preference
              </span>
              <div className="flex gap-2">
                {(['Classic', 'Eggless'] as DietaryOption[]).map((diet) => (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => setDietary(diet)}
                    className={`min-h-[38px] rounded-full border px-4 text-xs font-medium transition-colors ${
                      dietary === diet
                        ? 'border-[#26150E] bg-[#EFE5D8] text-[#26150E]'
                        : 'border-[#26150E]/20 text-[#6E4D3B]'
                    }`}
                  >
                    {diet}
                    {diet === 'Eggless' ? ' (+₹100)' : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Inscription */}
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#6E4D3B] uppercase">
                Chocolate Plaque Message (Optional)
              </label>
              <input
                type="text"
                maxLength={40}
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                placeholder="Happy Birthday / Celebrate Today..."
                className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#26150E] focus:border-[#26150E] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 border-t border-[#26150E]/10 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-xs text-[#6E4D3B]">Total Price</span>
                <span className="tabular-nums font-display text-3xl font-semibold text-[#26150E]">
                  {formatINR(unitPrice * quantity)}
                </span>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center rounded-full border border-[#26150E]/20 bg-[#F5EFE6]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center text-[#26150E]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="tabular-nums w-8 text-center text-sm font-semibold text-[#26150E]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center text-[#26150E]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#26150E] px-6 text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#382117]"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4 text-[#D5B387]" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Bag · {formatINR(unitPrice * quantity)}</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCustomizeCake(cake);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#26150E]/25 px-5 text-xs font-medium text-[#26150E] transition-colors hover:bg-[#26150E]/6"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Customize Layers</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
