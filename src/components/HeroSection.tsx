import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HERO_FLAVORS, formatINR } from '../data/cakes';
import type { CakeProduct } from '../types/bakery';
import { HandwrittenArrow } from './BotanicalDecor';
import { CakeVisual } from './CakeVisual';

interface HeroSectionProps {
  activeCake: CakeProduct;
  onSelectHeroFlavor: (cakeId: string) => void;
  onOpenProduct: (cake: CakeProduct) => void;
  onOpenCustomizer: () => void;
}

export function HeroSection({
  activeCake,
  onSelectHeroFlavor,
  onOpenProduct,
  onOpenCustomizer,
}: HeroSectionProps) {
  const isChocolate = activeCake.id === 'chocolate-truffle';

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5EFE6] via-[#F2E9DD] to-[#EAE0D2] pt-8 pb-24 sm:pt-12 sm:pb-32"
    >
      {/* Subtle studio light aura behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,250,244,0.85)_0%,rgba(245,239,230,0)_72%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.26em] text-[#5C3D2E] uppercase">
              Don&apos;t Just
            </p>
            <h1 className="mt-2 font-display text-4xl leading-[1.02] font-normal tracking-tight text-[#26150E] sm:text-5xl lg:text-[3.55rem]">
              HAVE A SLICE.
              <br />
              HAVE A MOMENT.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#4E3529]">
              More than just cakes — we create edible moments, crafted with love,
              for your most special days.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#mood"
                className="group inline-flex min-h-[44px] items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#26150E] uppercase transition-colors hover:text-[#8E5F33]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#26150E]/35 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:border-[#26150E]">
                  <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <span className="whitespace-nowrap">Scroll to Explore</span>
              </a>

              <button
                type="button"
                onClick={onOpenCustomizer}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#26150E] px-6 py-2.5 text-xs font-medium tracking-[0.12em] text-[#F5EFE6] uppercase transition-all duration-150 hover:bg-[#382117] whitespace-nowrap"
              >
                <span>Create Your Cake</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Center Cake Pedestal Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center justify-center lg:col-span-4"
          >
            {/* Handwritten annotation */}
            <div className="mb-1 hidden self-end pr-4 text-right text-[#4E3529] sm:block">
              <span className="font-script block -rotate-6 text-xl leading-none">
                Pure indulgence
                <br />
                in every bite
              </span>
              <HandwrittenArrow flip className="ml-auto h-8 w-12 text-[#5C3D2E]/70" />
            </div>

            <button
              type="button"
              onClick={() => onOpenProduct(activeCake)}
              className="group relative flex w-full max-w-[360px] flex-col items-center focus:outline-none"
              aria-label={`View ${activeCake.name} details`}
            >
              <div className="relative h-[290px] w-[290px] overflow-hidden rounded-[2rem] border border-[#26150E]/10 bg-[#EFE6DC] shadow-[0_26px_54px_-18px_rgba(38,21,14,0.28)] sm:h-[330px] sm:w-[330px]">
                <CakeVisual
                  image={
                    isChocolate ? '/assets/cakes/hero-chocolate-cake.jpg' : activeCake.image
                  }
                  alt={activeCake.name}
                  accentTone={activeCake.accentTone}
                  showPedestal
                  className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 text-center">
                <p className="text-xs font-medium tracking-[0.14em] text-[#6E4D3B] uppercase">
                  {activeCake.category} · {formatINR(activeCake.basePrice)} onwards
                </p>
                <p className="font-display mt-0.5 text-2xl font-medium text-[#26150E] group-hover:underline">
                  {activeCake.name}
                </p>
              </div>
            </button>
          </motion.div>

          {/* Right Flavor Selector Stack */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3 lg:col-span-3"
          >
            <p className="mb-1 text-[11px] font-semibold tracking-[0.2em] text-[#6E4D3B] uppercase">
              Signature Flavors
            </p>
            {HERO_FLAVORS.map((flavor) => {
              const isSelected = activeCake.id === flavor.cakeId;
              return (
                <button
                  key={flavor.id}
                  type="button"
                  onClick={() => onSelectHeroFlavor(flavor.cakeId)}
                  className={`group flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[#26150E]/25 bg-[#FAF6F0] shadow-[0_10px_24px_-10px_rgba(38,21,14,0.22)]'
                      : 'border-[#26150E]/10 bg-[#FAF6F0]/65 hover:bg-[#FAF6F0]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={flavor.thumb}
                      alt={flavor.label}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 shrink-0 rounded-xl object-cover border border-[#26150E]/10"
                    />
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-medium text-[#26150E]">
                        {flavor.label}
                      </span>
                      <span className="tabular-nums block text-xs text-[#6E4D3B]">
                        From {formatINR(flavor.priceFrom)}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isSelected
                        ? 'bg-[#26150E] text-[#F5EFE6]'
                        : 'bg-[#26150E]/8 text-[#26150E] group-hover:bg-[#26150E] group-hover:text-[#F5EFE6]'
                    }`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Curved Wave Transition into Dark Chocolate Mood Section */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="h-12 w-full sm:h-20"
          aria-hidden="true"
        >
          <path
            d="M0,16 C280,108 980,96 1440,22 L1440,110 L0,110 Z"
            fill="#26150E"
          />
        </svg>
      </div>
    </section>
  );
}
