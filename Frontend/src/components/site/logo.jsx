export const Crest = ({ className = "", light = false }) => (
  <img
    src="/dog.png"
    alt="Charles Mont spaniel crest"
    className={`${className} select-none ${light ? "crest-light" : ""}`}
    draggable={false}
  />
);

export const Logo = ({ light = false, compact = false }) => (
  <span className={`inline-flex items-end gap-2.5 ${light ? "text-[#F4EFE6]" : "text-[#111110]"}`}>
    <Crest className={compact ? "h-8 w-8" : "h-11 w-11"} light={light} />
    <span className="flex flex-col leading-none">
      <span className={`font-display tracking-[0.06em] ${compact ? "text-lg" : "text-2xl"}`}>CHARLES MONT</span>
      <span className="mt-1 flex items-center gap-2 font-display text-[10px] tracking-[0.3em] opacity-80">
        <span className="h-px w-4 bg-current" />EST. MMXXVI<span className="h-px flex-1 bg-current" />
      </span>
    </span>
  </span>
);
