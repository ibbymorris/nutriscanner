import Image from "next/image";
import { Bell } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden shrink-0">
          <Image
            src="https://picsum.photos/seed/avatar/100/100"
            alt="User avatar"
            width={40}
            height={40}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h1 className="font-semibold text-lg leading-tight tracking-tight text-ink">Meals</h1>
          <p className="text-body text-xs leading-relaxed">Today - Alex Demo</p>
        </div>
      </div>
      <button className="flex items-center justify-center w-11 h-11 bg-white border border-line rounded-full shrink-0">
        <Bell className="w-4 h-4 text-ink" />
      </button>
    </header>
  );
}
