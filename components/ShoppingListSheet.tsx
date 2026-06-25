import { motion } from "motion/react";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";

interface ShoppingListSheetProps {
  onClose: () => void;
}

export function ShoppingListSheet({ onClose }: ShoppingListSheetProps) {
  const [items, setItems] = useState([
    { id: 1, name: "Wild Salmon Fillet", amount: "200g", price: "£4.50", checked: false },
    { id: 2, name: "Quinoa", amount: "100g", price: "£0.85", checked: false },
    { id: 3, name: "Asparagus", amount: "1 bunch", price: "£1.01", checked: true },
  ]);

  const toggleItem = (id: number) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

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
        className="absolute bottom-0 left-0 right-0 h-[70%] bg-[#f9fafb] rounded-t-[38px] shadow-[0_-16px_36px_rgba(16,24,40,0.22)] flex flex-col z-50 overflow-hidden"
      >
        <div className="shrink-0 px-4 pt-3 pb-4 bg-white rounded-t-[38px] border-b border-line z-10">
          <div className="w-11 h-1.5 bg-gray-300 rounded-full mx-auto mb-4" />
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#fff4ec] text-brand rounded-full flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-ink font-semibold text-[17px] leading-tight">Shopping list</h2>
              <p className="text-body text-[13px] mt-0.5">3 items · about £6.36</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
          <div className="flex flex-col gap-2">
            {items.map(item => (
              <div 
                key={item.id} 
                onClick={() => toggleItem(item.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border bg-white cursor-pointer transition-colors ${
                  item.checked ? "border-line/60 opacity-60" : "border-line shadow-sm"
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                  item.checked ? "bg-brand border-brand" : "border-gray-300"
                }`}>
                  {item.checked && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-[15px] ${item.checked ? "text-muted line-through" : "text-ink"}`}>
                    {item.name}
                  </p>
                  <p className="text-body text-xs mt-0.5">{item.amount}</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold text-[13px] ${item.checked ? "text-muted" : "text-ink"}`}>
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 py-4 bg-white border-t border-line shrink-0">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-b from-brand-2 to-brand border border-brand/20 rounded-xl text-white font-semibold text-[15px] py-3.5 text-center shadow-sm hover:opacity-90 transition-opacity"
          >
            Done
          </button>
        </div>
      </motion.div>
    </>
  );
}
