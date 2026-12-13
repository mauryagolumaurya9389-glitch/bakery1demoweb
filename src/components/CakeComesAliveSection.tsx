import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { CRAFT_STAGES } from '../data/cakes';
import { BotanicalSketch } from './BotanicalDecor';

export function CakeComesAliveSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#26150E] py-20 text-[#F5EFE6] sm:py-24"
    >
      <BotanicalSketch
        light
        className="absolute -bottom-12 -left-8 h-72 w-72 opacity-55"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Story Heading */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl leading-[1.06] font-normal tracking-wide text-[#F5EFE6] uppercase sm:text-[2.7rem]">
              THE CAKE
              <br />
              COMES ALIVE
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E5D7C6]/85">
              Scroll to watch the magic unfold.
            </p>

            {/* Active Stage Chef Note */}
            <div className="mt-8 rounded-2xl border border-[#F5EFE6]/12 bg-[#331D14]/85 p-5">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D5B387] uppercase">
                Stage {CRAFT_STAGES[activeStage].number} ·{' '}
                {CRAFT_STAGES[activeStage].metric}
              </p>
              <p className="font-display mt-1.5 text-2xl text-[#FAF6F0]">
                {CRAFT_STAGES[activeStage].title}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#E5D7C6]/90">
                {CRAFT_STAGES[activeStage].detail}
              </p>
            </div>

            <a
              href="#dna"
              className="mt-8 inline-flex min-h-[44px] items-center gap-3 text-xs font-medium tracking-[0.18em] text-[#F5EFE6]/85 uppercase transition-colors hover:text-[#D5B387]"
            >
              <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
              <span>Inside The Cake</span>
            </a>
          </div>

          {/* Right 4 Craft Stages */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {CRAFT_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <motion.button
                  key={stage.number}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  className={`group relative flex flex-col items-start rounded-3xl border p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[#D5B387]/60 bg-[#331D14] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.65)]'
                      : 'border-[#F5EFE6]/10 bg-[#2C1911] hover:border-[#F5EFE6]/25'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#1E100A]">
                    <img
                      src={stage.image}
                      alt={stage.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {idx < CRAFT_STAGES.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-2 hidden h-3.5 w-3.5 text-[#D5B387]/60 lg:absolute lg:top-16 lg:-right-4 lg:z-10 lg:block"
                    />
                  )}

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#D5B387]">
                    <span className="tabular-nums font-display text-lg">
                      {stage.number}
                    </span>
                  </span>
                  <h3 className="mt-1 font-sans text-sm font-semibold text-[#FAF6F0]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]/75">
                    {stage.caption}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
