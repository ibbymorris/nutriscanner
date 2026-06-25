"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { Search, Plus } from "lucide-react";

interface ScanSheetProps {
  onScanComplete: () => void;
  onCancel: () => void;
}

type TabType = "photo" | "barcode" | "search";

export function ScanSheet({ onScanComplete, onCancel }: ScanSheetProps) {
  const [activeTab, setActiveTab] = useState<TabType>("photo");

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-ink/30 z-40"
        onClick={onCancel}
      />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[38px] shadow-[0_-16px_36px_rgba(16,24,40,0.22)] px-4 pt-3 pb-8 z-50 flex flex-col"
      >
        <div className="w-11 h-1.5 bg-gray-300 rounded-full mx-auto mb-4 shrink-0" />
        
        <div className="flex items-center justify-between mb-3 shrink-0">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-ink font-semibold text-base">Log Lunch</h2>
            <p className="text-body text-[11.5px]">Scan keeps the meal type attached.</p>
          </div>
          <div className="bg-[#ecfdf3] border border-[#abefc6] text-[#067647] font-semibold text-[10.5px] px-2 py-1 rounded-full whitespace-nowrap">
            {activeTab === "photo" && "Photo scan"}
            {activeTab === "barcode" && "Barcode scan"}
            {activeTab === "search" && "Manual search"}
          </div>
        </div>

        <div className="bg-gray-100 rounded-xl grid grid-cols-3 p-1 gap-1 mb-3 shrink-0">
          <div 
            onClick={() => setActiveTab("photo")}
            className={`${activeTab === "photo" ? "bg-white text-ink shadow-sm" : "text-body hover:bg-white/50"} rounded-[10px] font-bold text-xs py-2 text-center cursor-pointer transition-colors`}
          >
            Food photo
          </div>
          <div 
            onClick={() => setActiveTab("barcode")}
            className={`${activeTab === "barcode" ? "bg-white text-ink shadow-sm" : "text-body hover:bg-white/50"} rounded-[10px] font-bold text-xs py-2 text-center cursor-pointer transition-colors`}
          >
            Barcode
          </div>
          <div 
            onClick={() => setActiveTab("search")}
            className={`${activeTab === "search" ? "bg-white text-ink shadow-sm" : "text-body hover:bg-white/50"} rounded-[10px] font-bold text-xs py-2 text-center cursor-pointer transition-colors`}
          >
            Search
          </div>
        </div>

        {activeTab === "photo" && (
          <div className="relative h-[278px] rounded-[20px] overflow-hidden mb-3 shrink-0">
            <Image
              src="https://picsum.photos/seed/scan-food/400/300"
              alt="Scanning food"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-5 border-2 border-white/80 rounded-[26px]" />
            
            <div className="absolute top-16 left-14 bg-white/95 border border-white/60 text-gray-900 font-bold text-[11px] px-2.5 py-1.5 rounded-full shadow-sm">
              Butter
            </div>
            <div className="absolute top-40 left-8 bg-white/95 border border-white/60 text-gray-900 font-bold text-[11px] px-2.5 py-1.5 rounded-full shadow-sm">
              Olive oil
            </div>
            <div className="absolute top-30 right-10 bg-white/95 border border-white/60 text-gray-900 font-bold text-[11px] px-2.5 py-1.5 rounded-full shadow-sm">
              Salmon
            </div>
            <div className="absolute bottom-14 right-14 bg-white/95 border border-white/60 text-gray-900 font-bold text-[11px] px-2.5 py-1.5 rounded-full shadow-sm">
              Cream
            </div>
          </div>
        )}

        {activeTab === "barcode" && (
          <div className="relative h-[278px] rounded-[20px] overflow-hidden mb-3 bg-[#1c1c1e] flex items-center justify-center shrink-0">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative w-56 h-36 flex items-center justify-center">
              <div className="w-full h-[2px] bg-red-500 shadow-[0_0_12px_rgba(239,68,68,1)] animate-pulse z-10" />
              <div className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-white rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-[3px] border-r-[3px] border-white rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-[3px] border-l-[3px] border-white rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-white rounded-br-xl" />
            </div>
            <div className="absolute bottom-6 bg-black/60 px-3 py-1.5 rounded-full text-white/90 text-xs font-semibold backdrop-blur-sm">
              Position barcode in frame
            </div>
          </div>
        )}

        {activeTab === "search" && (
          <div className="relative h-[278px] rounded-[20px] mb-3 bg-gray-50 flex flex-col p-3 border border-line shrink-0">
            <div className="relative mb-3 shrink-0">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search for a food..." 
                className="w-full bg-white border border-line rounded-xl pl-9 pr-3 py-2.5 text-[13px] text-ink focus:outline-none focus:border-brand/40 focus:ring-1 focus:ring-brand/40 transition-shadow"
                autoFocus
              />
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col gap-1.5">
              <div className="text-[11px] font-semibold text-muted mb-0.5 px-1 uppercase tracking-wider">Recent</div>
              {['Oatmeal', 'Banana', 'Greek Yogurt', 'Whole Wheat Bread'].map(item => (
                <div key={item} className="flex items-center justify-between p-3 bg-white border border-line rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                  <span className="text-[13px] font-semibold text-ink">{item}</span>
                  <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center">
                    <Plus className="w-3.5 h-3.5 text-brand" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 mt-auto shrink-0">
          {activeTab === "photo" && (
            <>
              <button
                onClick={onCancel}
                className="bg-white border border-line rounded-xl text-body font-bold text-[13px] py-2.5 text-center hover:bg-gray-50 transition-colors"
              >
                Choose photo
              </button>
              <button
                onClick={onScanComplete}
                className="bg-gradient-to-b from-brand-2 to-brand border border-brand/20 rounded-xl text-white font-semibold text-[13px] py-2.5 text-center shadow-sm hover:opacity-90 transition-opacity"
              >
                Scan meal
              </button>
            </>
          )}

          {activeTab === "barcode" && (
            <>
              <button
                onClick={onCancel}
                className="bg-white border border-line rounded-xl text-body font-bold text-[13px] py-2.5 text-center hover:bg-gray-50 transition-colors"
              >
                Enter manually
              </button>
              <button
                onClick={onScanComplete}
                className="bg-gradient-to-b from-brand-2 to-brand border border-brand/20 rounded-xl text-white font-semibold text-[13px] py-2.5 text-center shadow-sm hover:opacity-90 transition-opacity"
              >
                Scan barcode
              </button>
            </>
          )}

          {activeTab === "search" && (
            <>
              <button
                onClick={onCancel}
                className="bg-white border border-line rounded-xl text-body font-bold text-[13px] py-2.5 text-center hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onScanComplete}
                className="bg-gradient-to-b from-brand-2 to-brand border border-brand/20 rounded-xl text-white font-semibold text-[13px] py-2.5 text-center shadow-sm hover:opacity-90 transition-opacity"
              >
                Done
              </button>
            </>
          )}
        </div>
      </motion.div>
    </>
  );
}
