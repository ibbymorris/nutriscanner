import { ReactNode } from "react";

export function PhoneMockup({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full max-w-[390px] h-[844px] bg-black rounded-[46px] p-2 shadow-[0_24px_44px_rgba(16,24,40,0.22)] overflow-hidden shrink-0 mx-auto">
      {/* Dynamic Island */}
      <div className="absolute top-[14px] left-1/2 -translate-x-1/2 w-[118px] h-[28px] bg-black rounded-full z-20"></div>
      
      {/* Screen Area */}
      <div className="relative w-full h-full bg-white rounded-[38px] overflow-hidden flex flex-col">
        {children}
      </div>
    </div>
  );
}
