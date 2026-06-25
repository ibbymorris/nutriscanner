import { UtensilsCrossed, ArrowRightLeft, ListOrdered, ChevronRight } from "lucide-react";
import Image from "next/image";

interface ResultCardsProps {
  onRecipeClick: () => void;
  onSwapClick: () => void;
  onShoppingClick: () => void;
}

export function ResultCards({ onRecipeClick, onSwapClick, onShoppingClick }: ResultCardsProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {/* Saved Meal Card */}
      <section className="bg-white border border-line rounded-[22px] flex items-center gap-3 p-3">
        <div className="relative w-[112px] h-[112px] rounded-2xl overflow-hidden shrink-0">
          <Image
            src="https://picsum.photos/seed/salmon-meal/200/200"
            alt="Creamy Lemon Garlic Salmon"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col flex-1 gap-1.5 min-w-0">
          <p className="text-brand font-semibold text-xs">Lunch saved</p>
          <h2 className="text-ink font-semibold text-xl tracking-tight leading-tight">
            Creamy Lemon Garlic Salmon
          </h2>
          <p className="text-body text-[13px] leading-relaxed">
            591 kcal · 34g protein · 9g carbs
          </p>
        </div>
      </section>

      {/* Ingredients Collapsed Card */}
      <article className="bg-white border border-line rounded-[18px] flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors">
        <div className="flex flex-col flex-1 min-w-0">
          <p className="text-ink font-semibold text-[15px]">Ingredients</p>
          <p className="text-body text-xs mt-0.5">6 detected · tap to review</p>
        </div>
        <ChevronRight className="w-5 h-5 text-quiet" />
      </article>

      {/* Prepared Card */}
      <article className="bg-white border border-line rounded-[22px] flex gap-3 p-3">
        <div className="relative w-[108px] h-[92px] rounded-2xl overflow-hidden shrink-0">
          <Image
            src="https://picsum.photos/seed/salmon/200/200"
            alt="Wild Salmon"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col flex-1 justify-between min-w-0">
          <div className="flex flex-col gap-1">
            <p className="text-body font-semibold text-xs">Prepare later</p>
            <h2 className="text-ink font-semibold text-[17px] tracking-tight leading-tight truncate">
              Wild Salmon & Quinoa
            </h2>
            <p className="text-body text-xs">Recipe, swap, or add ingredients</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onRecipeClick} className="flex items-center justify-center w-10 h-10 rounded-full border border-line hover:bg-gray-50 transition-colors">
              <UtensilsCrossed className="w-[18px] h-[18px] text-ink" />
            </button>
            <button onClick={onSwapClick} className="flex items-center justify-center w-10 h-10 rounded-full border border-line hover:bg-gray-50 transition-colors">
              <ArrowRightLeft className="w-[18px] h-[18px] text-ink" />
            </button>
          </div>
        </div>
      </article>

      {/* Shopping Card */}
      <article onClick={onShoppingClick} className="bg-white border border-line rounded-[20px] flex items-center gap-3 p-3 mb-24 cursor-pointer hover:bg-gray-50 transition-colors">
        <div className="flex items-center justify-center w-11 h-11 bg-[#fff4ec] rounded-full text-brand shrink-0">
          <ListOrdered className="w-[18px] h-[18px]" />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <p className="text-ink font-semibold text-[15px]">Shopping list</p>
          <p className="text-body text-xs mt-0.5">3 items for dinner</p>
        </div>
        <ChevronRight className="w-5 h-5 text-quiet" />
      </article>
    </div>
  );
}
