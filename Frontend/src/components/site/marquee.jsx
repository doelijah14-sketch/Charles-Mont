import { Crest } from "./Logo";

const WORDS = ["Est. MMXXVI", "Sydney, Australia", "Quiet Heritage", "The Harbour Edit", "Charles Mont"];

export const Marquee = ({ dark = false }) => {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-10">
          <span className="font-display text-5xl italic sm:text-7xl">{w}</span>
          <Crest className="h-10 w-10 sm:h-12 sm:w-12" light={dark} />
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={`overflow-hidden border-y py-8 ${dark ? "border-[#F4EFE6]/15 bg-[#141D2B] text-[#F4EFE6]" : "border-[#E2DDD5] bg-[#EFECE6]"}`}
      data-testid="editorial-marquee"
    >
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
};
