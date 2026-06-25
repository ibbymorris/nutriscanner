import { ScanLine, Plus, UtensilsCrossed, ArrowRightLeft, ListOrdered, ChevronRight } from "lucide-react";
import Image from "next/image";

interface ActionCardsProps {
  onScanClick: () => void;
  onRecipeClick: () => void;
  onSwapClick: () => void;
  onShoppingClick: () => void;
}

export function ActionCards({ onScanClick, onRecipeClick, onSwapClick, onShoppingClick }: ActionCardsProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {/* Hero Scan Focus */}
      <section className="bg-[#fffcfa] border border-[#ffe2cc] rounded-[22px] flex flex-col gap-3.5 p-3 overflow-hidden">
        <div className="flex flex-col gap-1">
          <p className="text-brand font-semibold text-xs">Lunch is empty</p>
          <h2 className="text-ink font-semibold text-2xl tracking-tight">Scan what you are eating</h2>
          <p className="text-body text-[13px] leading-relaxed">
            Start with a food photo. Barcode and search stay tucked behind Add.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onScanClick}
            className="flex items-center justify-center gap-2 bg-gradient-to-b from-brand-2 to-brand border border-brand/20 rounded-xl text-white font-semibold text-[13px] min-h-[44px] py-2 px-3 shadow-sm hover:opacity-90 transition-opacity"
          >
            <ScanLine className="w-[18px] h-[18px]" />
            Scan lunch
          </button>
          <button className="flex items-center justify-center gap-2 bg-white border border-line rounded-xl text-ink font-semibold text-[13px] min-h-[44px] py-2 px-3 hover:bg-gray-50 transition-colors">
            <Plus className="w-[18px] h-[18px]" />
            Add
          </button>
        </div>
      </section>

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
            <p className="text-brand font-semibold text-xs text-body">Prepare later</p>
            <h2 className="text-ink font-semibold text-[17px] tracking-tight leading-tight truncate">
              Wild Salmon & Quinoa
            </h2>
            <p className="text-body text-xs">580 kcal · 25 min · 3 items needed</p>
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
          <p className="text-body text-xs">3 items · about £6.36</p>
        </div>
        <ChevronRight className="w-5 h-5 text-quiet" />
      </article>
    </div>
  );
}
