"use client";

import { useState } from "react";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Header } from "@/components/Header";
import { WeekCalendar } from "@/components/WeekCalendar";
import { CalorieSummary } from "@/components/CalorieSummary";
import { ActionCards } from "@/components/ActionCards";
import { ResultCards } from "@/components/ResultCards";
import { BottomNav } from "@/components/BottomNav";
import { ScanSheet } from "@/components/ScanSheet";
import { ShoppingListSheet } from "@/components/ShoppingListSheet";
import { RecipeSheet } from "@/components/RecipeSheet";
import { SwapSheet } from "@/components/SwapSheet";
import { AnimatePresence } from "motion/react";

type AppState = "default" | "scanning" | "result";
type SheetState = "none" | "shopping" | "recipe" | "swap";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("default");
  const [activeSheet, setActiveSheet] = useState<SheetState>("none");

  const startScan = () => setAppState("scanning");
  const cancelScan = () => setAppState("default");
  const completeScan = () => {
    setAppState("result");
  };
  const closeSheet = () => setActiveSheet("none");

  // Summary Data Variations
  const defaultSummary = {
    consumed: 1489,
    left: 1361,
    carbs: { current: 118, max: 265, percent: 43 },
    protein: { current: 101, max: 180, percent: 56 },
    fat: { current: 32, max: 65, percent: 49 },
  };

  const resultSummary = {
    consumed: 2080,
    left: 770,
    carbs: { current: 127, max: 265, percent: 47 },
    protein: { current: 135, max: 180, percent: 75 },
    fat: { current: 51, max: 65, percent: 78 },
  };

  return (
    <main className="w-full flex items-center justify-center">
      <PhoneMockup>
        <div className="relative flex flex-col h-full bg-white overflow-hidden">
          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
            <div className="flex flex-col gap-2.5 px-4 pt-[58px]">
              <Header />
              <WeekCalendar />
              
              <CalorieSummary
                {...(appState === "result" ? resultSummary : defaultSummary)}
                isResult={appState === "result"}
              />

              {appState === "result" ? (
                <ResultCards 
                  onRecipeClick={() => setActiveSheet("recipe")}
                  onSwapClick={() => setActiveSheet("swap")}
                  onShoppingClick={() => setActiveSheet("shopping")}
                />
              ) : (
                <>
                  {appState === "scanning" && (
                    <div className="flex items-center justify-between px-1 mb-1">
                      <strong className="text-ink font-semibold text-base">Lunch</strong>
                      <span className="text-body text-xs">Empty</span>
                    </div>
                  )}
                  {/* When scanning, the hero text changes slightly per prototype */}
                  {appState === "scanning" ? (
                    <section className="bg-[#fffcfa] border border-[#ffe2cc] rounded-[22px] flex flex-col gap-3.5 p-3 overflow-hidden mb-24">
                      <div className="flex flex-col gap-1">
                        <p className="text-brand font-semibold text-xs">Food photo</p>
                        <h2 className="text-ink font-semibold text-2xl tracking-tight">Scan lunch</h2>
                        <p className="text-body text-[13px] leading-relaxed">
                          This will save directly into today.
                        </p>
                      </div>
                    </section>
                  ) : (
                    <ActionCards 
                      onScanClick={startScan}
                      onRecipeClick={() => setActiveSheet("recipe")}
                      onSwapClick={() => setActiveSheet("swap")}
                      onShoppingClick={() => setActiveSheet("shopping")}
                    />
                  )}
                </>
              )}
            </div>
          </div>

          <BottomNav />

          <AnimatePresence>
            {appState === "scanning" && (
              <ScanSheet onScanComplete={completeScan} onCancel={cancelScan} />
            )}
            {activeSheet === "shopping" && (
              <ShoppingListSheet onClose={closeSheet} />
            )}
            {activeSheet === "recipe" && (
              <RecipeSheet onClose={closeSheet} />
            )}
            {activeSheet === "swap" && (
              <SwapSheet onClose={closeSheet} />
            )}
          </AnimatePresence>
        </div>
      </PhoneMockup>
    </main>
  );
}
