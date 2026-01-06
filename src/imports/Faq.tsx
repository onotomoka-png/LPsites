import svgPaths from "./svg-yjp8mwuooc";

function FaqACircle() {
  return (
    <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[52px]" data-name="FAQ_A_ circle">
      <div className="absolute inset-[-11.54%_-7.69%_-1.92%_-3.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 58 59">
          <g id="FAQ_A_ circle">
            <rect fill="url(#paint0_linear_5_162)" height="52" rx="26" width="52" x="2" y="6" />
            <path d={svgPaths.p3b26b80} fill="var(--fill-0, white)" id="Q" />
            <circle cx="52" cy="6" fill="var(--fill-0, #FF00BF)" id="Ellipse 13" r="6" />
            <circle cx="4" cy="55" fill="var(--fill-0, #FFC943)" id="Ellipse 12" r="4" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_5_162" x1="12" x2="46.5" y1="13.5" y2="52">
              <stop stopColor="#FFC943" />
              <stop offset="1" stopColor="#FF00BF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <FaqACircle />
    </div>
  );
}

function FaqACircleTitle() {
  return (
    <div className="basis-0 content-stretch flex gap-[16px] grow items-center leading-[0] min-h-px min-w-px relative shrink-0" data-name="FAQ_A_circle + title">
      <Group />
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
        <p className="mb-0">値下げ交渉は</p>
        <p>可能ですか？</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="h-[52px] relative shrink-0 w-[20px]" data-name="button_-">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 52">
        <g id="button_-">
          <rect fill="white" height="52" width="20" />
          <path d={svgPaths.p38add000} fill="var(--fill-0, #111111)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

export default function Faq() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex gap-[16px] items-center px-[24px] py-[20px] relative rounded-[24px] size-full" data-name="FAQ">
      <FaqACircleTitle />
      <Button />
    </div>
  );
}