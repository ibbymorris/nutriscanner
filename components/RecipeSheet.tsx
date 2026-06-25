import { motion } from "motion/react";
import Image from "next/image";
import { Clock, ChefHat, Flame, CheckCircle2 } from "lucide-react";

interface RecipeSheetProps {
  onClose: () => void;
}

export function RecipeSheet({ onClose }: RecipeSheetProps) {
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
        className="absolute bottom-0 left-0 right-0 h-[85%] bg-white rounded-t-[38px] shadow-[0_-16px_36px_rgba(16,24,40,0.22)] flex flex-col z-50 overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 pt-3 pb-2 z-20 bg-gradient-to-b from-black/50 to-transparent">
          <div className="w-11 h-1.5 bg-white/80 rounded-full mx-auto" />
        </div>
        
        <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
          <div className="relative h-64 w-full shrink-0">
            <Image
              src="https://picsum.photos/seed/salmon/600/400"
              alt="Wild Salmon & Quinoa"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h2 className="font-semibold text-2xl tracking-tight mb-2">Wild Salmon & Quinoa</h2>
              <div className="flex items-center gap-4 text-[13px] font-medium">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 25 min</span>
                <span className="flex items-center gap-1.5"><Flame className="w-4 h-4" /> 580 kcal</span>
                <span className="flex items-center gap-1.5"><ChefHat className="w-4 h-4" /> Easy</span>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-6">
            <section>
              <h3 className="font-semibold text-ink text-base mb-3">Ingredients</h3>
              <ul className="space-y-3">
                {[
                  "1 (200g) Wild Salmon Fillet",
                  "100g Quinoa (rinsed)",
                  "1 bunch Asparagus (trimmed)",
                  "1 tbsp Olive Oil",
                  "Salt and Pepper to taste"
                ].map((ing, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span className="text-[15px] text-ink leading-relaxed">{ing}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="w-full h-px bg-line" />

            <section>
              <h3 className="font-semibold text-ink text-base mb-3">Instructions</h3>
              <div className="space-y-5">
                {[
                  "Preheat oven to 200°C. Line a baking tray with parchment paper.",
                  "Cook quinoa according to package directions. Set aside.",
                  "Place salmon and asparagus on the baking tray. Drizzle with olive oil, salt, and pepper.",
                  "Bake for 12-15 minutes until salmon is flaky and asparagus is tender.",
                  "Serve salmon and asparagus over a bed of warm quinoa."
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#fff4ec] text-brand flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-[15px] text-body leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-4 py-4 bg-white/95 backdrop-blur-md border-t border-line shrink-0 z-20">
          <button
            onClick={onClose}
            className="w-full bg-white border border-line rounded-xl text-ink font-semibold text-[15px] py-3.5 text-center shadow-sm hover:bg-gray-50 transition-colors"
          >
            Close Recipe
          </button>
        </div>
      </motion.div>
    </>
  );
}
