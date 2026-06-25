export function WeekCalendar() {
  const days = [
    { num: 22, name: "Mon" },
    { num: 23, name: "Tue" },
    { num: 24, name: "Wed" },
    { num: 25, name: "Thu", active: true },
    { num: 26, name: "Fri" },
    { num: 27, name: "Sat" },
    { num: 28, name: "Sun" },
  ];

  return (
    <section className="bg-white border border-line rounded-xl p-1">
      <div className="flex gap-2">
        {days.map((day) => (
          <div
            key={day.num}
            className={`flex flex-col items-center justify-center flex-1 min-w-0 p-1 rounded-lg border border-transparent gap-0.5 ${
              day.active
                ? "bg-[#fff4ec] border-[#ffe2cc]"
                : ""
            }`}
          >
            <span
              className={`font-semibold text-[15px] leading-snug tracking-tight ${
                day.active ? "text-brand" : "text-muted"
              }`}
            >
              {day.num}
            </span>
            <span
              className={`text-xs leading-none tracking-tight ${
                day.active ? "text-brand" : "text-quiet"
              }`}
            >
              {day.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
