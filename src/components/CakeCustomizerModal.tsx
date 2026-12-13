import React, { useMemo, useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import {
  CUSTOMIZER_OPTIONS,
  WEIGHT_SERVINGS,
  calculateCakePrice,
  formatINR,
} from '../data/cakes';
import type {
  CakeProduct,
  CustomCakeConfig,
  DietaryOption,
  WeightOption,
} from '../types/bakery';

interface CakeCustomizerModalProps {
  isOpen: boolean;
  initialCake?: CakeProduct | null;
  onClose: () => void;
  onAddCustomCake: (config: CustomCakeConfig, totalPrice: number) => void;
}

const WEIGHTS: WeightOption[] = ['500g', '1 kg', '1.5 kg', '2 kg'];

export function CakeCustomizerModal({
  isOpen,
  initialCake,
  onClose,
  onAddCustomCake,
}: CakeCustomizerModalProps) {
  const [occasion, setOccasion] = useState('Birthday');
  const [weight, setWeight] = useState<WeightOption>('1 kg');
  const [dietary, setDietary] = useState<DietaryOption>('Classic');
  const [sponge, setSponge] = useState(
    initialCake?.accentTone === 'vanilla'
      ? CUSTOMIZER_OPTIONS.sponges[1].name
      : initialCake?.accentTone === 'red-velvet'
        ? CUSTOMIZER_OPTIONS.sponges[2].name
        : CUSTOMIZER_OPTIONS.sponges[0].name
  );
  const [filling, setFilling] = useState(CUSTOMIZER_OPTIONS.fillings[0].name);
  const [frosting, setFrosting] = useState(CUSTOMIZER_OPTIONS.frostings[0].name);
  const [inscription, setInscription] = useState('');
  const [includeGiftBox, setIncludeGiftBox] = useState(true);
  const [includeCandles, setIncludeCandles] = useState(false);

  const selectedSpongeObj = useMemo(
    () => CUSTOMIZER_OPTIONS.sponges.find((s) => s.name === sponge) ?? CUSTOMIZER_OPTIONS.sponges[0],
    [sponge]
  );
  const selectedFillingObj = useMemo(
    () => CUSTOMIZER_OPTIONS.fillings.find((f) => f.name === filling) ?? CUSTOMIZER_OPTIONS.fillings[0],
    [filling]
  );
  const selectedFrostingObj = useMemo(
    () => CUSTOMIZER_OPTIONS.frostings.find((f) => f.name === frosting) ?? CUSTOMIZER_OPTIONS.frostings[0],
    [frosting]
  );

  const computedPrice = useMemo(() => {
    const baseAtelier = 1350 + selectedSpongeObj.extra + selectedFillingObj.extra + selectedFrostingObj.extra;
    const scaled = calculateCakePrice(baseAtelier, weight, dietary);
    return scaled + (includeGiftBox ? 150 : 0) + (includeCandles ? 120 : 0);
  }, [
    selectedSpongeObj,
    selectedFillingObj,
    selectedFrostingObj,
    weight,
    dietary,
    includeGiftBox,
    includeCandles,
  ]);

  if (!isOpen) return null;

  function handleConfirm() {
    onAddCustomCake(
      {
        occasion,
        weight,
        dietary,
        sponge,
        filling,
        frosting,
        inscription: inscription.trim(),
        includeGiftBox,
        includeCandles,
      },
      computedPrice
    );
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B0E09]/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#26150E]/15 bg-[#FAF6F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#26150E]/10 px-6 py-4 sm:px-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E5F33] uppercase">
              Bespoke Atelier Studio
            </p>
            <h2
              id="customizer-title"
              className="font-display text-2xl font-medium text-[#26150E] sm:text-3xl"
            >
              Create Your Bespoke Cake
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cake customizer"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#4E3529] transition-colors hover:bg-[#26150E]/8"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Left Live Layer Preview */}
          <div className="flex flex-col justify-between bg-[#26150E] p-6 text-[#F5EFE6] lg:col-span-5">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#D5B387] uppercase">
                Live Cross-Section Preview
              </p>
              <p className="mt-1 text-xs text-[#E5D7C6]/75">
                {occasion} · {weight} ({WEIGHT_SERVINGS[weight]}) · {dietary}
              </p>

              {/* Interactive Tiered Layer Stack */}
              <div className="my-8 flex flex-col items-center">
                {inscription.trim() && (
                  <div className="mb-3 rounded-lg border border-[#D5B387]/50 bg-[#3B2117] px-4 py-1.5 text-center shadow-md">
                    <span className="font-script text-lg text-[#F5EFE6]">
                      {inscription.trim()}
                    </span>
                  </div>
                )}

                <div className="w-56 overflow-hidden rounded-t-3xl rounded-b-xl border border-[#F5EFE6]/15 shadow-2xl">
                  {/* Frosting Top */}
                  <div
                    className="h-7 w-full transition-colors duration-300"
                    style={{ backgroundColor: selectedFrostingObj.color }}
                  />
                  {/* Sponge 1 */}
                  <div
                    className="h-8 w-full transition-colors duration-300"
                    style={{ backgroundColor: selectedSpongeObj.color }}
                  />
                  {/* Filling 1 */}
                  <div
                    className="h-4 w-full transition-colors duration-300"
                    style={{ backgroundColor: selectedFillingObj.color }}
                  />
                  {/* Sponge 2 */}
                  <div
                    className="h-8 w-full transition-colors duration-300"
                    style={{ backgroundColor: selectedSpongeObj.color }}
                  />
                  {/* Filling 2 */}
                  <div
                    className="h-4 w-full transition-colors duration-300"
                    style={{ backgroundColor: selectedFillingObj.color }}
                  />
                  {/* Sponge 3 */}
                  <div
                    className="h-8 w-full transition-colors duration-300"
                    style={{ backgroundColor: selectedSpongeObj.color }}
                  />
                </div>
                {/* Marble Stand */}
                <div className="h-3 w-64 rounded-full bg-[#EFE7DC] shadow-sm" />
                <div className="h-6 w-14 bg-[#DFD2C0]" />
                <div className="h-2.5 w-32 rounded-full bg-[#D5C6B5]" />
              </div>
            </div>

            <div className="space-y-2 border-t border-[#F5EFE6]/15 pt-4 text-xs">
              <div className="flex justify-between">
                <span className="text-[#E5D7C6]/75">Sponge</span>
                <span className="font-medium text-[#FAF6F0]">{sponge}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E5D7C6]/75">Filling</span>
                <span className="font-medium text-[#FAF6F0]">{filling}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#E5D7C6]/75">Finish</span>
                <span className="font-medium text-[#FAF6F0]">{frosting}</span>
              </div>
            </div>
          </div>

          {/* Right Configuration Controls */}
          <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
            {/* Occasion */}
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#4E3529] uppercase">
                01. Occasion
              </label>
              <div className="flex flex-wrap gap-2">
                {CUSTOMIZER_OPTIONS.occasions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOccasion(item)}
                    className={`min-h-[36px] rounded-full border px-3.5 text-xs font-medium transition-colors ${
                      occasion === item
                        ? 'border-[#26150E] bg-[#26150E] text-[#F5EFE6]'
                        : 'border-[#26150E]/20 bg-[#F5EFE6] text-[#26150E] hover:border-[#26150E]/45'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Weight & Dietary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#4E3529] uppercase">
                  02. Size & Weight
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {WEIGHTS.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWeight(w)}
                      className={`min-h-[38px] rounded-xl border px-3 text-xs font-medium transition-colors ${
                        weight === w
                          ? 'border-[#26150E] bg-[#26150E] text-[#F5EFE6]'
                          : 'border-[#26150E]/20 bg-[#F5EFE6] text-[#26150E]'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#4E3529] uppercase">
                  03. Recipe Preference
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Classic', 'Eggless'] as DietaryOption[]).map((diet) => (
                    <button
                      key={diet}
                      type="button"
                      onClick={() => setDietary(diet)}
                      className={`min-h-[38px] rounded-xl border px-3 text-xs font-medium transition-colors ${
                        dietary === diet
                          ? 'border-[#26150E] bg-[#26150E] text-[#F5EFE6]'
                          : 'border-[#26150E]/20 bg-[#F5EFE6] text-[#26150E]'
                      }`}
                    >
                      {diet}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sponge */}
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#4E3529] uppercase">
                04. Artisan Sponge
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CUSTOMIZER_OPTIONS.sponges.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSponge(item.name)}
                    className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                      sponge === item.name
                        ? 'border-[#26150E] bg-[#EFE5D8]'
                        : 'border-[#26150E]/15 bg-[#F5EFE6] hover:border-[#26150E]/35'
                    }`}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full border border-[#26150E]/20"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#26150E]">
                        {item.name}
                      </p>
                      <p className="truncate text-[11px] text-[#6E4D3B]">
                        {item.note}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Filling */}
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#4E3529] uppercase">
                05. Signature Filling
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CUSTOMIZER_OPTIONS.fillings.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setFilling(item.name)}
                    className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                      filling === item.name
                        ? 'border-[#26150E] bg-[#EFE5D8]'
                        : 'border-[#26150E]/15 bg-[#F5EFE6] hover:border-[#26150E]/35'
                    }`}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full border border-[#26150E]/20"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#26150E]">
                        {item.name}
                      </p>
                      <p className="truncate text-[11px] text-[#6E4D3B]">
                        {item.note}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Frosting */}
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#4E3529] uppercase">
                06. Exterior Frosting & Finish
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CUSTOMIZER_OPTIONS.frostings.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setFrosting(item.name)}
                    className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                      frosting === item.name
                        ? 'border-[#26150E] bg-[#EFE5D8]'
                        : 'border-[#26150E]/15 bg-[#F5EFE6] hover:border-[#26150E]/35'
                    }`}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full border border-[#26150E]/20"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#26150E]">
                        {item.name}
                      </p>
                      <p className="truncate text-[11px] text-[#6E4D3B]">
                        {item.note}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Inscription & Extras */}
            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#4E3529] uppercase">
                  07. Chocolate Plaque Inscription (Complimentary)
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder="e.g. Happy Anniversary, Tara & Kabir"
                  className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#26150E] focus:border-[#26150E] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIncludeGiftBox((prev) => !prev)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    includeGiftBox
                      ? 'border-[#26150E] bg-[#26150E] text-[#F5EFE6]'
                      : 'border-[#26150E]/20 text-[#26150E]'
                  }`}
                >
                  {includeGiftBox && <Check className="h-3.5 w-3.5 text-[#D5B387]" />}
                  <span>Ribbon Keepsake Box (+₹150)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIncludeCandles((prev) => !prev)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    includeCandles
                      ? 'border-[#26150E] bg-[#26150E] text-[#F5EFE6]'
                      : 'border-[#26150E]/20 text-[#26150E]'
                  }`}
                >
                  {includeCandles && <Check className="h-3.5 w-3.5 text-[#D5B387]" />}
                  <span>Beeswax Taper Candles (+₹120)</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#26150E]/10 bg-[#F5EFE6] px-6 py-4 sm:px-8">
          <div>
            <span className="block text-xs text-[#6E4D3B]">Bespoke Cake Total</span>
            <span className="tabular-nums font-display text-2xl font-semibold text-[#26150E]">
              {formatINR(computedPrice)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#26150E] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#382117]"
          >
            <Sparkles className="h-4 w-4 text-[#D5B387]" />
            <span>Add Bespoke Cake to Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
