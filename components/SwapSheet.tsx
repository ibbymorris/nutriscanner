import { motion } from "motion/react";
import Image from "next/image";
import { RefreshCw, Search } from "lucide-react";

interface SwapSheetProps {
  onClose: () => void;
}

export function SwapSheet({ onClose }: SwapSheetProps) {
  const options = [
    { name: "Grilled Chicken Salad", kcal: 450, time: "15 min", img: "https://picsum.photos/seed/chicken/100/100" },
    { name: "Tofu Stir Fry", kcal: 420, time: "20 min", img: "https://picsum.photos/seed/tofu/100/100" },
    { name: "Lentil Soup", kcal: 380, time: "30 min", img: "https://picsum.photos/seed/soup/100/100" },
    { name: "Steak & Sweet Potato", kcal: 650, time: "35 min", img: "https://picsum.photos/seed/steak/100/100" },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-ink/30 z-40"
        onClick={onClose}
      />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="absolute bottom-0 left-0 right-0 h-[80%] bg-[#f9fafb] rounded-t-[38px] shadow-[0_-16px_36px_rgba(16,24,40,0.22)] flex flex-col z-50 overflow-hidden"
      >
        <div className="shrink-0 px-4 pt-3 pb-4 bg-white rounded-t-[38px] border-b border-line z-10">
          <div className="w-11 h-1.5 bg-gray-300 rounded-full mx-auto mb-4" />
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 bg-gray-100 text-ink rounded-full flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-ink font-semibold text-[17px] leading-tight">Swap Meal</h2>
              <p className="text-body text-[13px] mt-0.5">Find an alternative for lunch</p>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input 
              type="text" 
              placeholder="Search alternatives..." 
              className="w-full bg-gray-50 border border-line rounded-xl pl-9 pr-3 py-2.5 text-[13px] text-ink focus:outline-none focus:border-brand/40 focus:ring-1 focus:ring-brand/40 transition-shadow"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
          <div className="text-[11px] font-semibold text-muted mb-2 px-1 uppercase tracking-wider">Suggested for you</div>
          <div className="flex flex-col gap-2">
            {options.map((option, i) => (
              <div 
                key={i} 
                className="flex items-center gap-3 p-2 bg-white border border-line rounded-2xl shadow-sm cursor-pointer hover:border-brand/40 transition-colors"
                onClick={onClose}
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <Image src={option.img} alt={option.name} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0 py-1">
                  <p className="font-semibold text-[15px] text-ink truncate">{option.name}</p>
                  <p className="text-body text-xs mt-0.5">{option.kcal} kcal · {option.time}</p>
                </div>
                <div className="pr-2">
                  <button className="bg-[#fff4ec] text-brand font-semibold text-xs px-3 py-1.5 rounded-lg">
                    Swap
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 py-4 bg-white border-t border-line shrink-0">
          <button
            onClick={onClose}
            className="w-full bg-white border border-line rounded-xl text-ink font-semibold text-[15px] py-3.5 text-center shadow-sm hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </>
  );
}
