export function Header() {
  return (
    <header className="flex items-center gap-3 px-5 py-3 border-b border-rule bg-cream">
      <svg className="w-7 h-7" viewBox="-50 -50 100 100">
        <rect x="-36" y="-7" width="72" height="14" rx="7" fill="#0A2540" transform="rotate(45)"/>
        <rect x="-36" y="-7" width="72" height="14" rx="7" fill="#0A2540" transform="rotate(-45)"/>
        <circle r="7" fill="#C25B3F"/>
      </svg>
      <div className="flex items-baseline gap-2">
        <h1 className="text-[19px] font-bold tracking-tight text-navy leading-none">Sufrix</h1>
        <span className="font-arabic text-[15px] text-terracotta">سفركس</span>
      </div>
      <div className="ml-auto text-[10.5px] uppercase tracking-[0.14em] text-muted-soft font-medium">
        Outreach · Cairo & Giza
      </div>
    </header>
  );
}
