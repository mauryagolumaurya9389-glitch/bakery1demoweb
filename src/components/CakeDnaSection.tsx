import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CAKE_DNA_LAYERS } from '../data/cakes';
import { QualityStampSeal } from './BotanicalDecor';

interface CakeDnaSectionProps {
  onOpenCustomizer: () => void;
}

export function CakeDnaSection({ onOpenCustomizer }: CakeDnaSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState('01');

  return (
    <section
      id="dna"
      className="relative overflow-hidden border-b border-[#26150E]/10 bg-[#F5EFE6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.24em] text-[#6E4D3B] uppercase">
              Inside The Cake
            </p>
            <h2 className="font-display mt-1 text-4xl font-normal text-[#26150E] uppercase sm:text-[2.7rem]">
              THE CAKE DNA
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4E3529]">
              Layers of love, in every bite.
            </p>

            <button
              type="button"
              onClick={onOpenCustomizer}
              className="mt-6 inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#26150E] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase transition-all duration-150 hover:bg-[#382117] active:scale-[0.98]"
            >
              <span>Explore Layers</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Center Slice Photo + Numbered Layers */}
          <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-12 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="sm:col-span-5"
            >
              <div className="overflow-hidden rounded-3xl border border-[#26150E]/10 bg-[#FAF6F0] p-3 shadow-[0_18px_40px_-20px_rgba(38,21,14,0.22)]">
                <img
                  src="/assets/cakes/cake-dna-slice.jpg"
                  alt="Layered chocolate truffle cake cross-section"
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              </div>
            </motion.div>

            <div className="space-y-3 sm:col-span-7">
              {CAKE_DNA_LAYERS.map((layer) => {
                const isSelected = selectedIndex === layer.index;
                return (
                  <button
                    key={layer.index}
                    type="button"
                    onClick={() => setSelectedIndex(layer.index)}
                    onMouseEnter={() => setSelectedIndex(layer.index)}
                    className={`group flex w-full items-start gap-4 rounded-2xl border px-4 py-3 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#26150E]/25 bg-[#FAF6F0] shadow-xs'
                        : 'border-transparent hover:border-[#26150E]/12 hover:bg-[#FAF6F0]/60'
                    }`}
                  >
                    <span className="tabular-nums font-display text-lg font-medium text-[#8E5F33]">
                      {layer.index}
                    </span>
                    <div className="flex-1 border-l border-[#26150E]/15 pl-4">
                      <p className="text-sm font-semibold text-[#26150E]">
                        {layer.name}
                      </p>
                      <p className="text-xs text-[#6E4D3B]">{layer.description}</p>
                      {isSelected && (
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4E3529]">
                          {layer.origin}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Quality Stamp */}
          <div className="flex justify-center lg:col-span-2 lg:justify-end">
            <QualityStampSeal />
          </div>
        </div>
      </div>
    </section>
  );
}
