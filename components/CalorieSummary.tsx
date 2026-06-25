import { Wheat, Beef, Droplet } from "lucide-react";

interface CalorieSummaryProps {
  consumed: number;
  left: number;
  carbs: { current: number; max: number; percent: number };
  protein: { current: number; max: number; percent: number };
  fat: { current: number; max: number; percent: number };
  isResult?: boolean;
}

export function CalorieSummary({
  consumed,
  left,
  carbs,
  protein,
  fat,
  isResult = false,
}: CalorieSummaryProps) {
  const totalCaloriesPercent = Math.min((consumed / (consumed + left)) * 100, 100);

  return (
    <section className="bg-white border border-line rounded-2xl flex flex-col gap-2 p-2.5">
      <div className={`relative bg-gray-100 rounded-2xl overflow-hidden ${isResult ? "h-[72px]" : "h-20"}`}>
        {/* Progress Bar */}
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-b from-brand-2 to-brand rounded-l-2xl transition-all duration-1000 ease-out"
          style={{ width: `${totalCaloriesPercent}%` }}
        />
        
        {/* Copy Overlay */}
        <div className="absolute top-3 left-4 z-10">
          <p className="text-white font-semibold text-xs leading-relaxed">
            Consumed {consumed.toLocaleString()} kcal
          </p>
          <div className="flex items-baseline gap-1.5 mt-0.5 text-white">
            <strong className="font-semibold text-3xl tabular-nums leading-none">
              {left.toLocaleString()}
            </strong>
            <span className="font-semibold text-sm">kcal left</span>
          </div>
        </div>
      </div>

      {!isResult && (
        <div className="grid grid-cols-3 gap-2.5 mt-0.5">
          {/* Carbs */}
          <div className="flex flex-col gap-1 min-w-0">
            <b className="flex items-center gap-1 font-medium text-[13px] text-ink">
              <Wheat className="w-3.5 h-3.5 text-carb" /> Carbs
            </b>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-b from-[#ff9476] to-carb transition-all duration-1000 ease-out"
                style={{ width: `${carbs.percent}%` }}
              />
            </div>
            <small className="text-body text-[10.5px] whitespace-nowrap">
              {carbs.current}/{carbs.max}g
            </small>
          </div>

          {/* Protein */}
          <div className="flex flex-col gap-1 min-w-0">
            <b className="flex items-center gap-1 font-medium text-[13px] text-ink">
              <Beef className="w-3.5 h-3.5 text-protein" /> Protein
            </b>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-b from-[#ec99ff] to-protein transition-all duration-1000 ease-out"
                style={{ width: `${protein.percent}%` }}
              />
            </div>
            <small className="text-body text-[10.5px] whitespace-nowrap">
              {protein.current}/{protein.max}g
            </small>
          </div>

          {/* Fat */}
          <div className="flex flex-col gap-1 min-w-0">
            <b className="flex items-center gap-1 font-medium text-[13px] text-ink">
              <Droplet className="w-3.5 h-3.5 text-fat fill-fat/20" /> Fat
            </b>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-b from-[#ffe1a8] to-fat transition-all duration-1000 ease-out"
                style={{ width: `${fat.percent}%` }}
              />
            </div>
            <small className="text-body text-[10.5px] whitespace-nowrap">
              {fat.current}/{fat.max}g
            </small>
          </div>
        </div>
      )}
    </section>
  );
}
