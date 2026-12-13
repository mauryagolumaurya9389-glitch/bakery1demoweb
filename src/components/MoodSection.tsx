import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MOOD_OPTIONS } from '../data/cakes';
import type { MoodId } from '../types/bakery';
import { BotanicalSketch } from './BotanicalDecor';

interface MoodSectionProps {
  selectedMood: MoodId | null;
  onSelectMood: (moodId: MoodId | null) => void;
}

export function MoodSection({ selectedMood, onSelectMood }: MoodSectionProps) {
  return (
    <section
      id="mood"
      className="relative overflow-hidden bg-[#26150E] py-16 text-[#F5EFE6] sm:py-20"
    >
      {/* Subtle botanical sketches on edges matching reference */}
      <BotanicalSketch
        light
        className="absolute -bottom-8 -left-10 h-64 w-64 opacity-70"
      />
      <BotanicalSketch
        light
        className="absolute -top-6 -right-10 h-64 w-64 rotate-180 opacity-60"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Title */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.24em] text-[#D5B387] uppercase">
              Choose Your
            </p>
            <h2 className="font-display mt-1 text-4xl font-normal tracking-wide text-[#F5EFE6] sm:text-5xl">
              MOOD
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#E5D7C6]/85">
              Because every feeling deserves a cake.
            </p>
            {selectedMood && (
              <button
                type="button"
                onClick={() => onSelectMood(null)}
                className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#F5EFE6]/25 px-4 py-1.5 text-xs font-medium text-[#F5EFE6] transition-colors hover:bg-[#F5EFE6] hover:text-[#26150E]"
              >
                Show All Moods
              </button>
            )}
          </div>

          {/* Right 4 Arch Cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8">
            {MOOD_OPTIONS.map((mood, idx) => {
              const isSelected = selectedMood === mood.id;
              const isDarkCard = mood.theme === 'dark';

              return (
                <motion.button
                  key={mood.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  onClick={() => onSelectMood(isSelected ? null : mood.id)}
                  className={`group relative flex flex-col items-center justify-between rounded-t-[5rem] rounded-b-2xl px-3 pt-4 pb-5 text-center transition-all duration-200 hover:-translate-y-1 ${
                    isDarkCard
                      ? 'border border-[#D5B387]/45 bg-[#331D14] text-[#F5EFE6]'
                      : 'border border-transparent bg-[#EFE5D8] text-[#26150E]'
                  } ${
                    isSelected
                      ? 'ring-2 ring-[#D5B387] ring-offset-2 ring-offset-[#26150E]'
                      : ''
                  }`}
                >
                  <div className="h-16 w-16 overflow-hidden rounded-full border border-[#26150E]/12 bg-[#FAF6F0] shadow-xs sm:h-[72px] sm:w-[72px]">
                    <img
                      src={mood.image}
                      alt={mood.label}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <span className="mt-4 block min-h-[34px] text-[11px] leading-snug font-semibold tracking-[0.1em] uppercase">
                    {mood.label}
                  </span>

                  <span
                    className={`mt-3 flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                      isDarkCard
                        ? 'border-[#F5EFE6]/35 text-[#F5EFE6] group-hover:bg-[#F5EFE6] group-hover:text-[#26150E]'
                        : 'border-[#26150E]/25 text-[#26150E] group-hover:bg-[#26150E] group-hover:text-[#F5EFE6]'
                    }`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
