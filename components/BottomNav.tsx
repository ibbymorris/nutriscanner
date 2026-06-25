import { Utensils, ScanLine, Calendar, Bookmark, User } from "lucide-react";

export function BottomNav() {
  return (
    <nav className="absolute bottom-0 left-0 right-0 h-[78px] bg-white/95 backdrop-blur-md border-t border-gray-100 grid grid-cols-5 px-4 pt-1.5 pb-3 z-30">
      <div className="flex flex-col items-center justify-center gap-1 text-ink">
        <Utensils className="w-5 h-5 stroke-[2]" />
        <span className="text-[10px] font-bold">Meals</span>
      </div>
      <div className="flex flex-col items-center justify-start gap-1 text-muted relative">
        <div className="absolute -top-3 w-11 h-11 bg-zinc-900 rounded-2xl flex items-center justify-center shadow-md">
          <ScanLine className="w-5 h-5 text-white stroke-[2]" />
        </div>
        <span className="text-[10px] font-bold mt-9">Scan</span>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 text-muted">
        <Calendar className="w-5 h-5 stroke-[2]" />
        <span className="text-[10px] font-bold">Plan</span>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 text-muted">
        <Bookmark className="w-5 h-5 stroke-[2]" />
        <span className="text-[10px] font-bold">Saved</span>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 text-muted">
        <User className="w-5 h-5 stroke-[2]" />
        <span className="text-[10px] font-bold">Profile</span>
      </div>
    </nav>
  );
}
