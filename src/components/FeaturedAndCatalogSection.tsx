import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Check,
  Croissant,
  RotateCw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  CAKES_CATALOG,
  WEIGHT_SERVINGS,
  calculateCakePrice,
  formatINR,
} from '../data/cakes';
import type {
  CakeCategory,
  CakeProduct,
  DietaryOption,
  MoodId,
  WeightOption,
} from '../types/bakery';
import { BotanicalSketch, HandwrittenArrow } from './BotanicalDecor';
import { CakeVisual } from './CakeVisual';

interface FeaturedAndCatalogSectionProps {
  featuredCake: CakeProduct;
  selectedMood: MoodId | null;
  onClearMood: () => void;
  onSelectFeaturedCake: (cake: CakeProduct) => void;
  onOpenProduct: (cake: CakeProduct) => void;
  onOpenCustomizer: (initialCake?: CakeProduct) => void;
  onAddToCart: (
    cake: CakeProduct,
    weight: WeightOption,
    dietary: DietaryOption,
    quantity?: number
  ) => void;
}

const CATEGORIES: CakeCategory[] = [
  'All',
  'Signature Chocolate',
  'Vanilla & Floral',
  'Berry & Fruit',
  'Celebration',
];

const WEIGHTS: WeightOption[] = ['500g', '1 kg', '1.5 kg', '2 kg'];

export function FeaturedAndCatalogSection({
  featuredCake,
  selectedMood,
  onClearMood,
  onSelectFeaturedCake,
  onOpenProduct,
  onOpenCustomizer,
  onAddToCart,
}: FeaturedAndCatalogSectionProps) {
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>('500g');
  const [selectedDietary, setSelectedDietary] = useState<DietaryOption>('Classic');
  const [magicOpen, setMagicOpen] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [addedFeatured, setAddedFeatured] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('All');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const featuredPrice = calculateCakePrice(
    featuredCake.basePrice,
    selectedWeight,
    selectedDietary
  );

  const filteredCakes = useMemo(() => {
    return CAKES_CATALOG.filter((cake) => {
      const moodMatch = selectedMood ? cake.mood === selectedMood : true;
      const catMatch =
        activeCategory === 'All' ? true : cake.category === activeCategory;
      return moodMatch && catMatch;
    });
  }, [selectedMood, activeCategory]);

  function handleAddFeatured() {
    onAddToCart(featuredCake, selectedWeight, selectedDietary, 1);
    setAddedFeatured(true);
    setTimeout(() => setAddedFeatured(false), 1800);
  }

  function handleQuickAdd(cake: CakeProduct) {
    onAddToCart(cake, '500g', 'Classic', 1);
    setJustAddedId(cake.id);
    setTimeout(() => setJustAddedId(null), 1600);
  }

  return (
    <section
      id="cakes"
      className="relative overflow-hidden bg-[#F5EFE6] py-16 sm:py-24"
    >
      <BotanicalSketch className="absolute right-0 bottom-20 h-72 w-72 opacity-60" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Featured Cake Spotlight */}
        <div className="grid grid-cols-1 items-center gap-10 border-b border-[#26150E]/10 pb-16 lg:grid-cols-12 lg:gap-8">
          {/* Left Interactive Cake Pedestal */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="mb-2 flex items-center gap-1.5 self-start pl-4 text-[#4E3529]">
              <span className="font-script -rotate-6 text-lg leading-none">
                Double click
                <br />
                to see the magic
              </span>
              <HandwrittenArrow className="mt-2 h-7 w-10 text-[#6E4D3B]" />
            </div>

            <div
              onDoubleClick={() => setMagicOpen((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setMagicOpen((prev) => !prev);
                }
              }}
              aria-label={`Double click or press enter to inspect ${featuredCake.name} layers`}
              className="group relative flex h-[310px] w-full max-w-[360px] cursor-pointer items-center justify-center overflow-hidden rounded-[2rem] border border-[#26150E]/10 bg-[#FAF6F0] shadow-[0_24px_50px_-20px_rgba(38,21,14,0.22)] select-none sm:h-[340px]"
            >
              <CakeVisual
                image={featuredCake.image}
                alt={featuredCake.name}
                accentTone={featuredCake.accentTone}
                rotationDeg={rotationDeg}
                showPedestal
                className="h-full w-full"
              />

              {/* Magic Layer Reveal Overlay */}
              {magicOpen && (
                <div className="absolute inset-0 flex flex-col justify-between bg-[#26150E]/92 p-6 text-[#F5EFE6] backdrop-blur-xs transition-opacity">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D5B387] uppercase">
                      Inside {featuredCake.name}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMagicOpen(false);
                      }}
                      className="rounded-full border border-[#F5EFE6]/25 px-3 py-1 text-[11px] hover:bg-[#F5EFE6] hover:text-[#26150E]"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {featuredCake.layers.map((layer, idx) => (
                      <div
                        key={layer.name}
                        className="flex items-baseline justify-between border-b border-[#F5EFE6]/12 pb-2 text-xs"
                      >
                        <span className="font-medium text-[#FAF6F0]">
                          0{idx + 1}. {layer.name}
                        </span>
                        <span className="text-[#E5D7C6]/80">{layer.note}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-[#D5B387]">
                    Prepared fresh · {featuredCake.prepHours}h artisan setting
                  </p>
                </div>
              )}
            </div>

            {/* Interactive 360° Turntable Control */}
            <div className="mt-4 flex w-full max-w-[300px] items-center gap-3">
              <button
                type="button"
                onClick={() => setMagicOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C3D2E] hover:text-[#26150E] whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#A67B4D]" />
                <span>{magicOpen ? 'Hide Layers' : 'Magic View'}</span>
              </button>
              <div className="flex flex-1 items-center gap-2">
                <RotateCw className="h-3.5 w-3.5 text-[#6E4D3B]" />
                <input
                  type="range"
                  min={-180}
                  max={180}
                  value={rotationDeg}
                  onChange={(e) => setRotationDeg(Number(e.target.value))}
                  aria-label="360 degree cake view slider"
                  className="h-1 w-full cursor-pointer accent-[#26150E]"
                />
                <span className="tabular-nums text-[11px] font-medium text-[#5C3D2E]">
                  360°
                </span>
              </div>
            </div>
          </div>

          {/* Center Featured Details */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.24em] text-[#6E4D3B] uppercase">
              Featured Cake
            </p>
            <h2 className="font-display mt-1 text-4xl leading-[1.05] font-normal text-[#26150E] uppercase sm:text-[2.75rem]">
              {featuredCake.name}
            </h2>
            <p className="mt-2 text-sm font-medium text-[#5C3D2E]">
              {featuredCake.tagline}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4E3529]">
              {featuredCake.shortDescription}
            </p>

            {/* Weight Selector */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs text-[#6E4D3B]">
                <span className="font-medium tracking-wide uppercase">Select Weight</span>
                <span>{WEIGHT_SERVINGS[selectedWeight]}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {WEIGHTS.map((weight) => (
                  <button
                    key={weight}
                    type="button"
                    onClick={() => setSelectedWeight(weight)}
                    className={`min-h-[40px] rounded-full border px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      selectedWeight === weight
                        ? 'border-[#26150E] bg-[#26150E] text-[#F5EFE6]'
                        : 'border-[#26150E]/20 bg-[#FAF6F0] text-[#26150E] hover:border-[#26150E]/50'
                    }`}
                  >
                    {weight}
                  </button>
                ))}
              </div>
            </div>

            {/* Dietary Option */}
            <div className="mt-4 flex items-center gap-2">
              {(['Classic', 'Eggless'] as DietaryOption[]).map((diet) => (
                <button
                  key={diet}
                  type="button"
                  onClick={() => setSelectedDietary(diet)}
                  className={`min-h-[36px] rounded-full border px-4 text-xs font-medium transition-colors ${
                    selectedDietary === diet
                      ? 'border-[#26150E] bg-[#EFE5D8] text-[#26150E]'
                      : 'border-[#26150E]/15 text-[#6E4D3B] hover:border-[#26150E]/40'
                  }`}
                >
                  {diet}
                  {diet === 'Eggless' ? ' (+₹100)' : ''}
                </button>
              ))}
            </div>

            {/* Price & Primary CTA */}
            <div className="mt-6 flex flex-wrap items-baseline gap-2">
              <span className="tabular-nums font-display text-3xl font-semibold text-[#26150E]">
                {formatINR(featuredPrice)}
              </span>
              <span className="text-xs text-[#6E4D3B]">onwards · Freshly baked</span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAddFeatured}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#26150E] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase transition-all duration-150 hover:bg-[#382117] active:scale-[0.98]"
              >
                {addedFeatured ? (
                  <>
                    <Check className="h-4 w-4 text-[#D5B387]" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <span>Add to Cart</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onOpenProduct(featuredCake)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#26150E]/25 px-5 py-3 text-xs font-medium tracking-wide text-[#26150E] transition-colors hover:bg-[#26150E]/6"
              >
                Product Details
              </button>
            </div>
          </div>

          {/* Right Artisanal Trust Pillars */}
          <div className="flex flex-col gap-6 lg:col-span-3 lg:pl-4">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#26150E]/18 bg-[#FAF6F0] text-[#382117]">
                <Award className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#26150E]">
                  Premium Ingredients
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6E4D3B]">
                  Single-origin Belgian couverture and cultured dairy cream.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#26150E]/18 bg-[#FAF6F0] text-[#382117]">
                <Croissant className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#26150E]">
                  Freshly Baked Daily
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6E4D3B]">
                  Small-batch morning bakes timed to your delivery slot.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#26150E]/18 bg-[#FAF6F0] text-[#382117]">
                <SlidersHorizontal className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#26150E]">
                  Customisable for Every Occasion
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6E4D3B]">
                  Tailor sponge, filling, dietary preference, and gold plaques.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenCustomizer(featuredCake)}
              className="mt-1 self-start text-xs font-semibold tracking-[0.14em] text-[#8E5F33] uppercase underline underline-offset-4 hover:text-[#26150E]"
            >
              Customize This Cake →
            </button>
          </div>
        </div>

        {/* Curated Collection Grid */}
        <div className="pt-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.24em] text-[#6E4D3B] uppercase">
                The Atelier Menu
              </p>
              <h2 className="font-display mt-1 text-3xl font-normal text-[#26150E] sm:text-4xl">
                OUR SIGNATURE CAKES
              </h2>
              {selectedMood && (
                <div className="mt-2 flex items-center gap-2 text-xs text-[#6E4D3B]">
                  <span>
                    Curated for your mood:{' '}
                    <strong className="font-semibold text-[#26150E] uppercase">
                      {selectedMood}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={onClearMood}
                    className="font-medium text-[#8E5F33] underline hover:text-[#26150E]"
                  >
                    View all cakes
                  </button>
                </div>
              )}
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#EAE0D2]/70 p-1.5">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    activeCategory === category
                      ? 'bg-[#26150E] text-[#F5EFE6] shadow-xs'
                      : 'text-[#4E3529] hover:text-[#26150E]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredCakes.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-[#26150E]/10 bg-[#FAF6F0] p-12 text-center">
              <p className="font-display text-2xl text-[#26150E]">
                No cakes match this exact mood and category combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  onClearMood();
                }}
                className="mt-4 rounded-full bg-[#26150E] px-6 py-2.5 text-xs font-medium text-[#F5EFE6]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCakes.map((cake, index) => {
                const isAdded = justAddedId === cake.id;
                const isCurrentFeatured = featuredCake.id === cake.id;
                return (
                  <motion.article
                    key={cake.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#26150E]/10 bg-[#FAF6F0] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(38,21,14,0.2)]"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(cake)}
                        className="relative block aspect-[4/3] w-full overflow-hidden text-left"
                      >
                        <CakeVisual
                          image={cake.image}
                          alt={cake.name}
                          accentTone={cake.accentTone}
                          showPedestal
                          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="p-6 pb-4">
                        <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#6E4D3B] uppercase">
                          <span>{cake.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{cake.prepHours}h Prep</span>
                          {isCurrentFeatured && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#8E5F33]">Spotlight</span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display mt-2 text-2xl font-medium text-[#26150E]">
                          <button
                            type="button"
                            onClick={() => onOpenProduct(cake)}
                            className="text-left hover:underline"
                          >
                            {cake.name}
                          </button>
                        </h3>

                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#4E3529]">
                          {cake.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#26150E]/8 px-6 py-4">
                      <div>
                        <span className="tabular-nums text-base font-semibold text-[#26150E]">
                          {formatINR(cake.basePrice)}
                        </span>
                        <span className="ml-1 text-xs text-[#6E4D3B]">/ 500g</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectFeaturedCake(cake);
                            onOpenProduct(cake);
                          }}
                          className="min-h-[38px] rounded-full border border-[#26150E]/20 px-3.5 text-xs font-medium text-[#26150E] transition-colors hover:bg-[#26150E]/6"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(cake)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#26150E] px-4 text-xs font-medium text-[#F5EFE6] transition-colors hover:bg-[#382117] whitespace-nowrap"
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#D5B387]" />
                              <span>Added</span>
                            </>
                          ) : (
                            <span>Add to Bag</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
