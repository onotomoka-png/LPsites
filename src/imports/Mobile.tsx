import svgPaths from "./svg-xclea9p8wc";
import clsx from "clsx";
import imgKeyvisual2 from "figma:asset/7d66967601de362bc518f0c604930d98d6f7b735.png";
import img02Problem from "figma:asset/c7222af17df69ce644bffde235dcf5e2010308dc.png";
import img11 from "figma:asset/e33696360ec417b5e1b199353f1b1317f5db7ef1.png";
import imgPoint01Image from "figma:asset/f4070f8220757469657683a343a372c9a6835fc4.png";
import imgPoint01Image1 from "figma:asset/d0d1badc80f54bc45d1f9a4fa34dffd01abc935c.png";
import imgPoint01Image2 from "figma:asset/8b8c0f67ded01d856795e40bb887d851412d7758.png";
import CTAButton from "../app/components/CTAButton";
import { FAQItem } from "../app/components/FAQItem";
import PlanTable from "./Table";

function ImageStepBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div style={{ backgroundImage: "linear-gradient(141.531deg, rgb(28, 113, 250) 33.979%, rgb(161, 232, 27) 85.279%)" }} className="absolute content-stretch flex flex-col gap-[4px] items-center justify-center left-[14px] rounded-[44px] size-[56px] top-0">
      {children}
    </div>
  );
}

function TableBackgroundImage6({ children }: React.PropsWithChildren<{}>) {
  return (
    <div style={{ backgroundImage: "linear-gradient(0deg, rgba(255, 0, 191, 0) 0%, rgba(255, 0, 191, 0.08) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} className="basis-0 grow min-h-px min-w-px relative shrink-0">
      {children}
    </div>
  );
}

function BackgroundImage21({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-col items-center size-full">
      <div className="content-stretch flex flex-col gap-[32px] items-center pb-[32px] pt-[64px] px-[20px] relative w-full">{children}</div>
    </div>
  );
}

function Line10StrokeBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="basis-0 grow h-[3px] min-h-px min-w-px relative shrink-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 273 3">
        {children}
      </svg>
    </div>
  );
}
type BackgroundImage20Props = {
  additionalClassNames?: string;
};

function BackgroundImage20({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage20Props>) {
  return (
    <div style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }} className={clsx("flex flex-col font-['Noto_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[0px] tracking-[0.6px] w-full", additionalClassNames)}>
      <p className="leading-none">{children}</p>
    </div>
  );
}

function BackgroundImage19({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[4.4px] relative shrink-0 w-[112.8px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 112.8 4.4">
        {children}
      </svg>
    </div>
  );
}
type BackgroundImage18Props = {
  additionalClassNames?: string;
};

function BackgroundImage18({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage18Props>) {
  return (
    <div className={clsx("bg-[rgba(255,255,255,0.9)] max-w-[640px] relative rounded-[16px] shrink-0 w-full", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border-2 border-[rgba(255,255,255,0.9)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
      <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">{children}</div>
    </div>
  );
}

function BackgroundImage17({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[3px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 3">
        {children}
      </svg>
    </div>
  );
}

function BackgroundImage16({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">{children}</div>
    </div>
  );
}

function BackgroundImage15({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">{children}</div>
    </div>
  );
}
type BackgroundImage15Props = {
  additionalClassNames?: string;
};

function FaqBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white h-[100px] relative rounded-tl-[24px] rounded-tr-[24px] shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[20px] relative size-full">{children}</div>
      </div>
    </div>
  );
}

function TableBackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage15 additionalClassNames="h-[66px]">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">{children}</div>
      </div>
    </BackgroundImage15>
  );
}
type ReviewBackgroundImageProps = {
  additionalClassNames?: string;
};

function ReviewBackgroundImage({ children, additionalClassNames = "" }: React.PropsWithChildren<ReviewBackgroundImageProps>) {
  return (
    <div className={clsx("max-w-[640px] relative rounded-[24px] shrink-0 w-full", additionalClassNames)}>
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[inherit] p-[24px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function IconBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[64px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}
type BackgroundImage14Props = {
  additionalClassNames?: string;
};

function BackgroundImage14({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage14Props>) {
  return (
    <div className={clsx("h-[12.5px] relative w-[8px]", additionalClassNames)}>
      <div className="absolute inset-[-8%_-12.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.0002 14.5002">
          {children}
        </svg>
      </div>
    </div>
  );
}

function BackgroundImage13({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage15>
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">{children}</div>
      </div>
    </BackgroundImage15>
  );
}

function BackgroundImage12({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[11.628px] relative shrink-0 w-[27.374px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.3745 11.6282">
        <g id="Step">{children}</g>
      </svg>
    </div>
  );
}

function BackgroundImage11({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white relative rounded-bl-[24px] rounded-br-[24px] shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[16px] pt-0 px-[24px] relative w-full">{children}</div>
      </div>
    </div>
  );
}
type BackgroundImage10Props = {
  additionalClassNames?: string;
};

function BackgroundImage10({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage10Props>) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center p-[12px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#111] text-[0px] text-center text-nowrap">
        <p className="leading-[1.2]">{children}</p>
      </div>
    </div>
  );
}

function BackgroundImage9({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <BackgroundImage10 additionalClassNames="size-full">{children}</BackgroundImage10>
    </div>
  );
}

function BackgroundImage8({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage11>
      <div className="basis-0 font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow leading-[2] min-h-px min-w-px relative shrink-0 text-[#111] text-[14px]">{children}</div>
    </BackgroundImage11>
  );
}
type FaqTextBackgroundImage1Props = {
  text: string;
  text1: string;
  text2: string;
};

function FaqTextBackgroundImage1({ text, text1, text2 }: FaqTextBackgroundImage1Props) {
  return (
    <BackgroundImage8>
      <p className="mb-0">{text}</p>
      <p className="mb-0">{text1}</p>
      <p>{text2}</p>
    </BackgroundImage8>
  );
}
type FaqTextBackgroundImageProps = {
  text: string;
  text1: string;
};

function FaqTextBackgroundImage({ text, text1 }: FaqTextBackgroundImageProps) {
  return (
    <BackgroundImage8>
      <p className="mb-0">{text}</p>
      <p>{text1}</p>
    </BackgroundImage8>
  );
}

function ButtonBackgroundImage() {
  return (
    <div className="h-[52px] relative shrink-0 w-[20px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 52">
        <g id="button_-">
          <path d={svgPaths.p2af77400} fill="var(--fill-0, #111111)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function FaqACircleBackgroundImage() {
  return (
    <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[52px]">
      <div className="absolute inset-[-11.54%_-7.69%_-1.92%_-3.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 58 59">
          <g id="FAQ_A_ circle">
            <rect fill="url(#paint0_linear_1_5067)" height="52" rx="26" width="52" x="2" y="6" />
            <path d={svgPaths.p3b26b80} fill="var(--fill-0, white)" id="Q" />
            <circle cx="52" cy="6" fill="var(--fill-0, #FF00BF)" id="Ellipse 13" r="6" />
            <circle cx="4" cy="55" fill="var(--fill-0, #FFC943)" id="Ellipse 12" r="4" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_5067" x1="12" x2="46.5" y1="13.5" y2="52">
              <stop stopColor="#FFC943" />
              <stop offset="1" stopColor="#FF00BF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
type BackgroundImageAndText6Props = {
  text: string;
};

function BackgroundImageAndText6({ text }: BackgroundImageAndText6Props) {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] mb-[-36px] relative rounded-[16px] shrink-0 w-full z-[1]">
      <div className="content-stretch flex items-start pl-[72px] pr-[24px] py-[20px] relative w-full">
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#111] text-[18px]">
          <p className="leading-[1.5]">{text}</p>
        </div>
      </div>
    </div>
  );
}

function StepBackgroundImage() {
  return (
    <BackgroundImage12>
      <path d={svgPaths.p382f900} fill="var(--fill-0, white)" id="Vector" />
      <path d={svgPaths.p14832f80} fill="var(--fill-0, white)" id="Vector_2" />
      <path d={svgPaths.p1445eb00} fill="var(--fill-0, white)" id="Vector_3" />
      <path d={svgPaths.p303a0300} fill="var(--fill-0, white)" id="Vector_4" />
    </BackgroundImage12>
  );
}

function ArrowBackgroundImage() {
  return (
    <div className="h-[25.974px] relative shrink-0 w-[78.219px] z-[1]">
      <div className="absolute inset-[0_0_-6.81%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.2188 27.743">
          <g id="Arrow">
            <circle cx="1.5" cy="1.5" fill="var(--fill-0, white)" id="Ellipse 10" r="1.5" />
            <path d={svgPaths.p10ef1ee0} id="Union" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="3" />
            <circle cx="76.7188" cy="1.5" fill="var(--fill-0, white)" id="Ellipse 11" r="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BackgroundImage7() {
  return (
    <div className="absolute left-[12px] size-[6px] top-[48px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
        <circle cx="3" cy="3" fill="var(--fill-0, #7FC302)" id="Ellipse 13" r="3" />
      </svg>
    </div>
  );
}

function BackgroundImage6() {
  return (
    <div className="absolute left-[19px] size-[8px] top-[55px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <circle cx="4" cy="4" fill="var(--fill-0, #005AEC)" id="Ellipse 12" r="4" />
      </svg>
    </div>
  );
}

function TableBackgroundImage4() {
  return (
    <BackgroundImage13>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="leading-[1.5]">{` htmlデータ`}</p>
      </div>
    </BackgroundImage13>
  );
}
type BackgroundImage5Props = {
  text: string;
  text1: string;
};

function BackgroundImage5({ text, text1 }: BackgroundImage5Props) {
  return (
    <BackgroundImage16>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[1.5] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </BackgroundImage16>
  );
}
type TableBackgroundImage3Props = {
  additionalClassNames?: string;
};

function TableBackgroundImage3({ additionalClassNames = "" }: TableBackgroundImage3Props) {
  return (
    <BackgroundImage15>
      <BackgroundImage4 text="有" text1="約10万円" additionalClassNames="w-full" />
    </BackgroundImage15>
  );
}
type TableBackgroundImage2Props = {
  additionalClassNames?: string;
};

function TableBackgroundImage2({ additionalClassNames = "" }: TableBackgroundImage2Props) {
  return (
    <BackgroundImage15 additionalClassNames="h-[58px]">
      <BackgroundImageAndText4 text="可" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}
type BackgroundImageAndText5Props = {
  text: string;
};

function BackgroundImageAndText5({ text }: BackgroundImageAndText5Props) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex items-center justify-center p-[12px] relative w-full">
        <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
          <p className="leading-[1.2]">{text}</p>
        </div>
      </div>
    </div>
  );
}
type BackgroundImage4Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function BackgroundImage4({ text, text1, additionalClassNames = "" }: BackgroundImage4Props) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center px-[12px] py-[8px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[1.5] relative shrink-0 text-[#111] text-[0px] text-center text-nowrap">
        <p className="mb-0 text-[14px]">{text}</p>
        <p className="text-[10px]">{text1}</p>
      </div>
    </div>
  );
}
type TableBackgroundImage1Props = {
  text: string;
  text1: string;
};

function TableBackgroundImage1({ text, text1 }: TableBackgroundImage1Props) {
  return (
    <BackgroundImage15 additionalClassNames="h-[66px]">
      <BackgroundImage4 text={text} text1={text1} additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}
type TableBackgroundImageProps = {
  additionalClassNames?: string;
};

function TableBackgroundImage({ additionalClassNames = "" }: TableBackgroundImageProps) {
  return (
    <BackgroundImage15 additionalClassNames={additionalClassNames}>
      <BackgroundImageAndText4 text="無" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}
type BackgroundImageAndText4Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText4({ text, additionalClassNames = "" }: BackgroundImageAndText4Props) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center px-[12px] py-[8px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="leading-[1.5]">{text}</p>
      </div>
    </div>
  );
}
type BackgroundImageAndText3Props = {
  text: string;
};

function BackgroundImageAndText3({ text }: BackgroundImageAndText3Props) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <BackgroundImageAndText4 text={text} additionalClassNames="w-full" />
    </div>
  );
}
type BackgroundImageAndText2Props = {
  text: string;
};

function BackgroundImageAndText2({ text }: BackgroundImageAndText2Props) {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <BackgroundImageAndText3 text={text} />
    </div>
  );
}
type TableBackgroundImageAndTextProps = {
  text: string;
};

function TableBackgroundImageAndText({ text }: TableBackgroundImageAndTextProps) {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <BackgroundImageAndText3 text={text} />
    </div>
  );
}
type BackgroundImageAndText1Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText1({ text, additionalClassNames = "" }: BackgroundImageAndText1Props) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center p-[12px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#111] text-[12px] text-center text-nowrap">
        <p className="leading-[1.2]">{text}</p>
      </div>
    </div>
  );
}

function Frame31BackgroundImage() {
  return (
    <BackgroundImage17>
      <circle cx="1.5" cy="1.5" fill="var(--fill-0, #7FC302)" id="Ellipse 7" r="1.5" />
    </BackgroundImage17>
  );
}

function Frame30BackgroundImage() {
  return (
    <BackgroundImage17>
      <circle cx="1.5" cy="1.5" fill="var(--fill-0, #005AEC)" id="Ellipse 7" r="1.5" />
    </BackgroundImage17>
  );
}

function Frame26BackgroundImage() {
  return (
    <BackgroundImage17>
      <circle cx="1.5" cy="1.5" fill="var(--fill-0, #FFC943)" id="Ellipse 7" r="1.5" />
    </BackgroundImage17>
  );
}
type Point01TitleBackgroundImageProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function Point01TitleBackgroundImage({ text, text1, additionalClassNames = "" }: Point01TitleBackgroundImageProps) {
  return (
    <div className={clsx("content-stretch flex flex-col gap-[12px] items-center relative shrink-0 text-center text-nowrap w-full", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[16px]">
        <p className="leading-none text-nowrap">{text}</p>
      </div>
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[20px]">
        <p className="leading-none text-nowrap">{text1}</p>
      </div>
    </div>
  );
}

function PointBackgroundImage() {
  return (
    <div className="h-[14.85px] relative shrink-0 w-[46.853px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46.8526 14.8501">
        <g id="Point">
          <path d={svgPaths.p3e403580} fill="var(--fill-0, #FF00BF)" id="Vector" />
          <path d={svgPaths.p692e800} fill="var(--fill-0, #FF00BF)" id="Vector_2" />
          <path d={svgPaths.p3eecc600} fill="var(--fill-0, #FF00BF)" id="Vector_3" />
          <path d={svgPaths.p52b2d00} fill="var(--fill-0, #FF00BF)" id="Vector_4" />
          <path d={svgPaths.p8035400} fill="var(--fill-0, #FF00BF)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundImage3() {
  return (
    <div className="h-[23px] relative shrink-0 w-[25.935px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.9351 23">
        <g id="Group 3">
          <circle cx="5" cy="5" fill="var(--fill-0, #7FC302)" id="Ellipse 7" r="5" />
          <circle cx="17.9351" cy="15" fill="var(--fill-0, #FF00BF)" id="Ellipse 6" r="8" />
        </g>
      </svg>
    </div>
  );
}
type ProblemBackgroundImageAndTextProps = {
  text: string;
};

function ProblemBackgroundImageAndText({ text }: ProblemBackgroundImageAndTextProps) {
  return (
    <BackgroundImage18>
      <div className="content-stretch flex gap-[16px] items-center justify-center max-w-[inherit] pl-[16px] pr-[24px] py-[20px] relative w-full">
        <CheckBackgroundImage />
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#111] text-[18px]">
          <p className="leading-[1.5]">{text}</p>
        </div>
      </div>
    </BackgroundImage18>
  );
}

function CheckBackgroundImage() {
  return (
    <div className="h-[42.014px] relative shrink-0 w-[46px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 42.0137">
        <g id="Check">
          <circle cx="24" cy="22.0137" fill="url(#paint0_linear_1_5015)" id="Ellipse 5" r="20" />
          <path d={svgPaths.p26cc7a00} id="Vector 1" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="3" />
          <circle cx="4" cy="4" fill="var(--fill-0, #005AEC)" id="Ellipse 6" r="4" />
          <circle cx="44" cy="40.0068" fill="var(--fill-0, #FF00BF)" id="Ellipse 7" r="2" />
          <circle cx="34.5" cy="14.5068" fill="var(--fill-0, white)" id="Ellipse 8" r="1.5" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_5015" x1="8" x2="36.5" y1="7.01367" y2="37.5137">
            <stop offset="0.118551" stopColor="#005AEC" />
            <stop offset="1" stopColor="#FF00BF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function BackgroundImage2() {
  return (
    <div className="flex flex-col items-center max-w-[inherit] size-full">
      <div className="content-stretch flex flex-col gap-[12px] isolate items-center max-w-[inherit] px-[24px] py-[32px] relative w-full">
        <BackgroundImageAndText text="フォームを送信するだけ" />
        <div className="max-w-[440px] w-full z-[1]">
          <CTAButton />
        </div>
      </div>
    </div>
  );
}

function BackgroundImage1() {
  return (
    <div className="flex items-center justify-center relative shrink-0">
      <div className="flex-none rotate-[180deg] scale-y-[-100%]">
        <BackgroundImage14>
          <path d={svgPaths.p3b882300} id="Vector 2" stroke="var(--stroke-0, #111111)" strokeDasharray="1 4" strokeLinecap="round" strokeWidth="2" />
        </BackgroundImage14>
      </div>
    </div>
  );
}

function BackgroundImage() {
  return (
    <BackgroundImage14 additionalClassNames="shrink-0">
      <path d={svgPaths.p3b882300} id="Vector 3" stroke="var(--stroke-0, #111111)" strokeDasharray="1 4" strokeLinecap="round" strokeWidth="2" />
    </BackgroundImage14>
  );
}
type BackgroundImageAndTextProps = {
  text: string;
};

function BackgroundImageAndText({ text }: BackgroundImageAndTextProps) {
  return (
    <div className="content-stretch flex gap-[8px] items-end justify-center relative shrink-0 z-[2]">
      <BackgroundImage />
      <p className="font-['Noto_Sans_CJK_JP:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[#111] text-[16px] text-center text-nowrap">{text}</p>
      <BackgroundImage1 />
    </div>
  );
}

function Cta() {
  return (
    <div className="bg-gradient-to-b from-[13.807%] from-[rgba(255,255,255,0)] max-w-[1080px] mb-[-154px] relative shrink-0 to-[#ffffff] via-[#ffffff] via-[48.102%] w-full" data-name="CTA">
      <BackgroundImage2 />
    </div>
  );
}

function Fv() {
  return (
    <div className="aspect-[375/630] content-stretch flex flex-col items-center justify-end max-h-[1075.199951171875px] max-w-[639.9999389648438px] pb-[154px] pt-0 px-0 relative shrink-0 w-full" data-name="FV">
      <div className="aspect-[750/1260] mb-[-154px] relative shrink-0 w-full" data-name="keyvisual 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgKeyvisual2} />
      </div>
      <Cta />
    </div>
  );
}

function Component01Fv() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="01_FV">
      <Fv />
    </div>
  );
}

function Problem() {
  return (
    <BackgroundImage18 additionalClassNames="h-[82px]">
      <div className="content-stretch flex gap-[16px] items-center justify-center max-w-[inherit] pl-[16px] pr-[24px] py-[20px] relative size-full">
        <CheckBackgroundImage />
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.4] min-h-px min-w-px relative shrink-0 text-[#111] text-[0px]">
          <p className="mb-0 text-[15px] tracking-[0.6px]">運用もCRもやってきたが</p>
          <p className="text-[18px]">改善インパクトが少ない</p>
        </div>
      </div>
    </BackgroundImage18>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full">
      <Problem />
      <ProblemBackgroundImageAndText text="何か新しい提案をしたい" />
      <ProblemBackgroundImageAndText text="粗利を稼ぎたい" />
    </div>
  );
}

function Component02Problem() {
  return (
    <div className="relative shrink-0 w-full" data-name="02_Problem">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[rgba(183,183,183,0.5)] inset-0" />
        <div className="absolute inset-0 mix-blend-multiply overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={img02Problem} />
        </div>
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0.2) 20%, rgba(255, 255, 255, 0.2) 80%, rgb(255, 255, 255) 100%)" }} />
      </div>
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center pb-[64px] pt-[32px] px-[24px] relative w-full">
          <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[1.5] relative shrink-0 text-[#111] text-[28px] text-center tracking-[1.12px] underline w-full">
            <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid mb-0">こんなお悩み</p>
            <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid">ありませんか？</p>
          </div>
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-[#f0f0f0] content-stretch flex h-[40px] items-center justify-center mb-[-6px] px-[16px] py-[10px] relative rounded-[30px] shrink-0">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#111] text-[20px] text-center text-nowrap tracking-[0.8px]">
        <p className="leading-none">そんな時は</p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[6px] pt-0 px-0 relative shrink-0" data-name="吹き出し">
      <Frame8 />
      <div className="flex items-center justify-center mb-[-6px] relative shrink-0 size-[13px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[135deg]">
          <div className="h-0 relative w-[18.385px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3848 3">
                <line id="Line 11" stroke="var(--stroke-0, #F0F0F0)" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="16.8848" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <BackgroundImage19>
      <g id="Frame 19">
        <circle cx="2.2" cy="2.2" fill="var(--fill-0, #FFC943)" id="Ellipse 7" r="2.2" />
        <line id="Line 10" stroke="url(#paint0_linear_1_5037)" strokeLinecap="round" strokeWidth="4" x1="14.4" x2="98.4" y1="2.4" y2="2.4" />
        <circle cx="110.6" cy="2.2" fill="var(--fill-0, #005AEC)" id="Ellipse 8" r="2.2" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_5037" x1="12.4" x2="100.4" y1="4.9" y2="4.9">
          <stop stopColor="#FFC943" />
          <stop offset="1" stopColor="#005AEC" />
        </linearGradient>
      </defs>
    </BackgroundImage19>
  );
}

function HeadingH() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-[335px]" data-name="Heading / H2">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[1.5] min-w-full relative shrink-0 text-[#111] text-[0px] text-center tracking-[2.24px] w-[min-content]">
        <p className="mb-0">
          <span className="text-[28px]">LP制作</span>
          <span className="text-[20px]">を</span>
        </p>
        <p className="text-[28px]">してみませんか？</p>
      </div>
      <Frame5 />
    </div>
  );
}

function SolutionTitle() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="solution_title">
      <Component />
      <HeadingH />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
      <div className="h-[207.137px] max-h-[395.7251892089844px] max-w-[640px] relative shrink-0 w-[335px]" data-name="アートボード 1 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={img11} />
      </div>
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full shrink-0 sticky text-[#111] text-[0px] text-center top-0 w-[min-content]">
        <p className="leading-[2] mb-0">
          <span className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[20px]">圧倒的な成功実績</span>
          <span className="text-[14px]">と</span>
          <span className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[20px]">プロの分析力</span>
          <span className="text-[14px]">で</span>
        </p>
        <p className="leading-[2] text-[20px]">
          <span className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold">顧客へ新しい効果改善</span>を提供
        </p>
      </div>
      <div className="absolute bg-[rgba(255,0,191,0.1)] h-[6px] left-[calc(50%+84.5px)] mix-blend-multiply rounded-[6px] top-[256.57px] translate-x-[-50%] w-[125px]" />
      <div className="absolute bg-[rgba(255,201,67,0.3)] h-[6px] left-[calc(50%-32.5px)] mix-blend-multiply rounded-[6px] top-[297.57px] translate-x-[-50%] w-[210px]" />
      <div className="absolute bg-[rgba(127,195,2,0.2)] h-[6px] left-[calc(50%-76.5px)] mix-blend-multiply rounded-[6px] top-[256.57px] translate-x-[-50%] w-[170px]" />
    </div>
  );
}

function Component03Solution() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] relative shrink-0 w-full" data-name="03_Solution">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[48px] items-center pb-0 pt-[32px] px-[20px] relative w-full">
          <SolutionTitle />
          <Frame14 />
        </div>
      </div>
    </div>
  );
}

function Cta1() {
  return (
    <div className="bg-white max-w-[1080px] relative shrink-0 w-full" data-name="CTA">
      <BackgroundImage2 />
    </div>
  );
}

function Frame7() {
  return (
    <BackgroundImage19>
      <g id="Frame 19">
        <circle cx="2.2" cy="2.2" fill="var(--fill-0, #FF00BF)" id="Ellipse 7" r="2.2" />
        <line id="Line 10" stroke="url(#paint0_linear_1_4987)" strokeLinecap="round" strokeWidth="4" x1="14.4" x2="98.4" y1="2.4" y2="2.4" />
        <circle cx="110.6" cy="2.2" fill="var(--fill-0, #7FC302)" id="Ellipse 8" r="2.2" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4987" x1="12.4" x2="100.4" y1="4.9" y2="4.9">
          <stop stopColor="#FF00BF" />
          <stop offset="1" stopColor="#7FC302" />
        </linearGradient>
      </defs>
    </BackgroundImage19>
  );
}

function HeadingH1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full" data-name="Heading / H2">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full relative shrink-0 text-[#111] text-[0px] text-center tracking-[2.24px] w-[min-content]">
        <p className="leading-none mb-0 text-[24px]">LPチームの</p>
        <p className="leading-none">
          <span className="font-['DIN_2014:Regular',sans-serif] not-italic text-[40px]">3</span>
          <span className="text-[28px]">つのポイント</span>
        </p>
      </div>
      <Frame7 />
    </div>
  );
}

function Component6() {
  return (
    <div className="h-[24.072px] relative shrink-0 w-[27.148px]" data-name="01">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.1479 24.072">
        <g id="01">
          <path d={svgPaths.p2e954100} fill="var(--fill-0, #FF00BF)" id="Vector" />
          <path d={svgPaths.p562e700} fill="var(--fill-0, #FF00BF)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Label() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] items-end justify-center mb-[-16px] pl-[14px] pr-[16px] py-[8px] relative rounded-[24px] shrink-0 w-[144px] z-[2]" data-name="Label">
      <BackgroundImage3 />
      <PointBackgroundImage />
      <Component6 />
    </div>
  );
}

function Text() {
  return (
    <div className="backdrop-blur-[3px] backdrop-filter bg-[rgba(255,255,255,0.9)] mb-[-16px] relative rounded-[24px] shrink-0 w-full z-[1]" data-name="Text">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-1px] pointer-events-none rounded-[25px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center leading-[0] pb-[24px] pt-[30px] px-[24px] relative text-[#111] w-full">
          <Point01TitleBackgroundImage text="効果改善をお約束" text1="あたり率75%" />
          <div className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[2] relative shrink-0 text-[14px] text-justify w-full">
            <p className="mb-0">徹底した分析・調査に基づき、効果改善を目指せるLP制作行っています。</p>
            <p>月一回のナレッジ共有会やイベント参加でインプット常にインプットし続け、多くの引き出しからお客様のサービスに適した施策を提案いたします。</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col isolate items-center mb-[-48px] pb-[16px] pt-0 px-0 relative shrink-0 w-[327px]">
      <Label />
      <Text />
    </div>
  );
}

function Point() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[640px] pb-[48px] pt-0 px-0 relative rounded-[24px] shrink-0 w-full" data-name="Point">
      <div className="aspect-[295/180] max-h-[268.4745788574219px] max-w-[440px] mb-[-48px] relative shrink-0 w-full" data-name="#point_01_image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgPoint01Image} />
      </div>
      <Frame3 />
    </div>
  );
}

function Component7() {
  return (
    <div className="h-[24.072px] relative shrink-0 w-[32.466px]" data-name="02">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32.4657 24.072">
        <g id="02">
          <path d={svgPaths.p1f953f00} fill="var(--fill-0, #FF00BF)" id="Vector" />
          <path d={svgPaths.p562e700} fill="var(--fill-0, #FF00BF)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Label1() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] items-end justify-center mb-[-16px] pl-[14px] pr-[16px] py-[8px] relative rounded-[24px] shrink-0 w-[144px] z-[2]" data-name="Label">
      <BackgroundImage3 />
      <PointBackgroundImage />
      <Component7 />
    </div>
  );
}

function Text1() {
  return (
    <div className="backdrop-blur-[3px] backdrop-filter bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col gap-[16px] items-center mb-[-16px] pb-[24px] pt-[30px] px-[24px] relative rounded-[24px] shrink-0 w-[327px] z-[1]" data-name="Text">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-1px] pointer-events-none rounded-[25px]" />
      <Point01TitleBackgroundImage text="どんな業種にも対応" text1="幅広い改善実績" additionalClassNames="leading-[0] text-[#111]" />
      <div className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[2] relative shrink-0 text-[#111] text-[14px] text-justify w-full">
        <p className="mb-0">教育、金融、通販など、多岐にわたる業種で成果を出したノウハウを蓄積。</p>
        <p>お客様の商材に合わせた最適な構成・施策を柔軟にご提案します。</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col isolate items-center mb-[-48px] pb-[16px] pt-0 px-0 relative shrink-0">
      <Label1 />
      <Text1 />
    </div>
  );
}

function Point1() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[640px] pb-[48px] pt-0 px-0 relative rounded-[24px] shrink-0 w-full" data-name="Point">
      <div className="aspect-[295/180] max-h-[268.4745788574219px] max-w-[440px] mb-[-48px] relative shrink-0 w-full" data-name="#point_01_image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgPoint01Image1} />
      </div>
      <Frame4 />
    </div>
  );
}

function Component8() {
  return (
    <div className="h-[24.072px] relative shrink-0 w-[32.704px]" data-name="03">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32.7036 24.072">
        <g id="03">
          <path d={svgPaths.pb2b7880} fill="var(--fill-0, #FF00BF)" id="Vector" />
          <path d={svgPaths.p562e700} fill="var(--fill-0, #FF00BF)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Label2() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] items-end justify-center mb-[-16px] pl-[14px] pr-[16px] py-[8px] relative rounded-[24px] shrink-0 w-[144px] z-[2]" data-name="Label">
      <BackgroundImage3 />
      <PointBackgroundImage />
      <Component8 />
    </div>
  );
}

function Text2() {
  return (
    <div className="backdrop-blur-[3px] backdrop-filter bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col gap-[16px] items-center mb-[-16px] pb-[24px] pt-[30px] px-[24px] relative rounded-[24px] shrink-0 w-[327px] z-[1]" data-name="Text">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-1px] pointer-events-none rounded-[25px]" />
      <Point01TitleBackgroundImage text="提案の幅を広げる新プラン" text1="ベーシックプラン登場" additionalClassNames="leading-[0] text-[#111]" />
      <div className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[2] relative shrink-0 text-[#111] text-[14px] text-justify w-full">
        <p className="mb-0">2025年12月に私たちはベーシックプランを新設いたしました。</p>
        <p className="mb-0">AIを使って構成〜コーディングまで実装。</p>
        <p>デザインはLPチームのデザイナーによる微修正でビジュアルも担保できます。今後のアップデート情報も乞うご期待ください。</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col isolate items-center mb-[-48px] pb-[16px] pt-0 px-0 relative shrink-0">
      <Label2 />
      <Text2 />
    </div>
  );
}

function Point2() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[640px] pb-[48px] pt-0 px-0 relative rounded-[24px] shrink-0 w-full" data-name="Point">
      <div className="aspect-[295/180] max-h-[268.4745788574219px] max-w-[440px] mb-[-48px] relative shrink-0 w-full" data-name="#point_01_image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgPoint01Image2} />
      </div>
      <Frame9 />
    </div>
  );
}

function Point3() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-center relative shrink-0 w-full" data-name="Point_01-03">
      <Point />
      <Point1 />
      <Point2 />
    </div>
  );
}

function Component04Point() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center pb-[32px] pt-[64px] px-0 relative shrink-0 w-full" data-name="04_Point" style={{ backgroundImage: "linear-gradient(rgb(255, 255, 255) 0%, rgb(237, 212, 231) 18.75%, rgb(255, 255, 255) 50.481%, rgb(229, 243, 216) 96%, rgb(255, 255, 255) 100%)" }}>
      <HeadingH1 />
      <Point3 />
    </div>
  );
}

function Frame10() {
  return (
    <BackgroundImage19>
      <g id="Frame 19">
        <circle cx="2.2" cy="2.2" fill="var(--fill-0, #FFC943)" id="Ellipse 7" r="2.2" />
        <line id="Line 10" stroke="url(#paint0_linear_1_5004)" strokeLinecap="round" strokeWidth="4" x1="14.4" x2="98.4" y1="2.4" y2="2.4" />
        <circle cx="110.6" cy="2.2" fill="var(--fill-0, #7FC302)" id="Ellipse 8" r="2.2" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_5004" x1="12.4" x2="100.4" y1="4.9" y2="4.9">
          <stop stopColor="#FFC943" />
          <stop offset="1" stopColor="#7FC302" />
        </linearGradient>
      </defs>
    </BackgroundImage19>
  );
}

function HeadingH2() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-[335px]" data-name="Heading / H2">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[1.5] min-w-full relative shrink-0 text-[#111] text-[28px] text-center tracking-[2.24px] w-[min-content]">
        <p className="mb-0">多くの改善実績を</p>
        <p>出しています！</p>
      </div>
      <Frame10 />
    </div>
  );
}

function Icon() {
  return (
    <IconBackgroundImage>
      <rect fill="var(--fill-0, white)" height="64" rx="32" width="64" />
      <circle cx="7" cy="12" fill="var(--fill-0, #FFC943)" id="Ellipse 9" r="3" />
      <path d={svgPaths.p20820380} fill="var(--fill-0, #FFC943)" id="Union" />
    </IconBackgroundImage>
  );
}

function VoiceATitlePeople() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start leading-[0] min-h-px min-w-px relative shrink-0" data-name="voice_A_title + people">
      <BackgroundImage20 additionalClassNames="text-[#de8a01]">
        <span className="text-[20px] tracking-[0.6px]">CVR</span>
        <span className="text-[#de8a01] text-[32px] tracking-[0.96px]">151</span>
        <span className="text-[20px] tracking-[0.6px]">%改善</span>
      </BackgroundImage20>
      <div className="flex flex-col font-['Noto_Sans_CJK_JP:Medium',sans-serif] justify-center not-italic relative shrink-0 text-[#111] text-[14px] w-full">
        <p className="leading-[1.2]">【新規】業界：金融（ローン）</p>
      </div>
    </div>
  );
}

function VoiceAUp() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Voice_A_up">
      <Icon />
      <VoiceATitlePeople />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[4px] items-end justify-center opacity-20 relative shrink-0 w-full">
      <Frame26BackgroundImage />
      <Line10StrokeBackgroundImage>
        <path d={svgPaths.p1c1e9c40} fill="var(--fill-0, #FFC943)" id="Line 10 (Stroke)" />
      </Line10StrokeBackgroundImage>
      <Frame26BackgroundImage />
    </div>
  );
}

function Review() {
  return (
    <ReviewBackgroundImage additionalClassNames="bg-[#faf7ea]">
      <VoiceAUp />
      <Frame11 />
      <div className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[2] relative shrink-0 text-[#111] text-[14px] text-justify w-full">
        <p className="mb-0">どのような用途でローンが使えるのか、具体的に使用するイメージやメリットが伝わりやすいようなコンテンツを挿入。</p>
        <p>イラストを多く使用し親近感をわかせるデザインを意識することで効果改善。</p>
      </div>
    </ReviewBackgroundImage>
  );
}

function Icon1() {
  return (
    <IconBackgroundImage>
      <rect fill="var(--fill-0, white)" height="64" rx="32" width="64" />
      <path d={svgPaths.p18f47980} fill="var(--fill-0, #005AEC)" id="Union" />
      <circle cx="7" cy="12" fill="var(--fill-0, #005AEC)" id="Ellipse 9" r="3" />
    </IconBackgroundImage>
  );
}

function VoiceBTitlePeople() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start leading-[0] min-h-px min-w-px relative shrink-0" data-name="voice_B_title + people">
      <BackgroundImage20 additionalClassNames="text-[#005aec]">
        <span className="text-[20px] tracking-[0.6px]">CVR</span>
        <span className="text-[#005aec] text-[32px] tracking-[0.96px]">262</span>
        <span className="text-[20px] tracking-[0.6px]">%改善</span>
      </BackgroundImage20>
      <div className="flex flex-col font-['Noto_Sans_CJK_JP:Medium',sans-serif] justify-center not-italic relative shrink-0 text-[#111] text-[14px] w-full">
        <p className="leading-[1.2]">【新規】業界：教育</p>
      </div>
    </div>
  );
}

function VoiceAUp1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Voice_A_up">
      <Icon1 />
      <VoiceBTitlePeople />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[4px] items-end justify-center opacity-20 relative shrink-0 w-full">
      <Frame30BackgroundImage />
      <Line10StrokeBackgroundImage>
        <path d={svgPaths.p1c1e9c40} fill="var(--fill-0, #005AEC)" id="Line 10 (Stroke)" />
      </Line10StrokeBackgroundImage>
      <Frame30BackgroundImage />
    </div>
  );
}

function Review1() {
  return (
    <ReviewBackgroundImage additionalClassNames="bg-gradient-to-b from-[#eaf0fa] to-[#f7faff]">
      <VoiceAUp1 />
      <Frame15 />
      <div className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[2] relative shrink-0 text-[#111] text-[14px] text-justify w-full">
        <p className="mb-0">夏期講習の内容、塾の特徴や強み...と情報ボリュームが多かったため、ユーザーの検討に必要な情報順に優先度をつけ整理し構成に落とし込む。</p>
        <p>夏らしい明るく元気なイメージと、商材の特性である「熱量」を落とし込んだデザインで、ポジテ���ブな印象に。</p>
      </div>
    </ReviewBackgroundImage>
  );
}

function Icon2() {
  return (
    <IconBackgroundImage>
      <rect fill="var(--fill-0, white)" height="64" rx="32" width="64" />
      <path d={svgPaths.p3821e8c0} fill="var(--fill-0, #7FC302)" id="Union" />
      <circle cx="7" cy="12" fill="var(--fill-0, #7FC302)" id="Ellipse 9" r="3" />
    </IconBackgroundImage>
  );
}

function VoiceATitlePeople1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start leading-[0] min-h-px min-w-px relative shrink-0" data-name="voice_A_title + people">
      <BackgroundImage20 additionalClassNames="text-[#47a901]">
        <span className="text-[20px] tracking-[0.6px]">CVR</span>
        <span className="text-[#47a901] text-[32px] tracking-[0.96px]">179</span>
        <span className="text-[20px] tracking-[0.6px]">%改善</span>
      </BackgroundImage20>
      <div className="flex flex-col font-['Noto_Sans_CJK_JP:Medium',sans-serif] justify-center not-italic relative shrink-0 text-[#111] text-[14px] w-full">
        <p className="leading-[1.2]">【LPO】業界：医療</p>
      </div>
    </div>
  );
}

function VoiceCUp() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Voice_C_up">
      <Icon2 />
      <VoiceATitlePeople1 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex gap-[4px] items-end justify-center opacity-20 relative shrink-0 w-full">
      <Frame31BackgroundImage />
      <Line10StrokeBackgroundImage>
        <path d={svgPaths.p1c1e9c40} fill="var(--fill-0, #7FC302)" id="Line 10 (Stroke)" />
      </Line10StrokeBackgroundImage>
      <Frame31BackgroundImage />
    </div>
  );
}

function Review2() {
  return (
    <ReviewBackgroundImage additionalClassNames="bg-gradient-to-b from-[#f0f4e8] to-[#fafbf9]">
      <VoiceCUp />
      <Frame16 />
      <div className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal leading-[2] relative shrink-0 text-[#111] text-[14px] text-justify w-full">
        <p className="mb-0">FV変更を実施。</p>
        <p className="mb-0">1枚で各院ベネフィットが伝わる形式に圧縮し、メディア出演の多い総院長の切り出し紹介欄を追加。</p>
        <p className="mb-0">3枚自動回転でボリューム化されていたFVを</p>
        <p>地域別に最適化することでスッキリ見えることに成功。</p>
      </div>
    </ReviewBackgroundImage>
  );
}

function VoiceAC() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-center overflow-clip shrink-0 sticky top-0 w-full" data-name="Voice_A-C">
      <Review />
      <Review1 />
      <Review2 />
    </div>
  );
}

function Component05Voice() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="05_Voice">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center pb-0 pt-[64px] px-[20px] relative w-full">
          <HeadingH2 />
          <VoiceAC />
        </div>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <BackgroundImage19>
      <g id="Frame 19">
        <circle cx="2.2" cy="2.2" fill="var(--fill-0, #005AEC)" id="Ellipse 7" r="2.2" />
        <line id="Line 10" stroke="url(#paint0_linear_1_4963)" strokeLinecap="round" strokeWidth="4" x1="14.4" x2="98.4" y1="2.4" y2="2.4" />
        <circle cx="110.6" cy="2.2" fill="var(--fill-0, #FF00BF)" id="Ellipse 8" r="2.2" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4963" x1="12.4" x2="100.4" y1="4.9" y2="4.9">
          <stop stopColor="#005AEC" />
          <stop offset="1" stopColor="#FF00BF" />
        </linearGradient>
      </defs>
    </BackgroundImage19>
  );
}

function HeadingH3() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full" data-name="Heading / H2">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full relative shrink-0 text-[#111] text-[28px] text-center tracking-[2.24px] w-[min-content]">
        <p className="leading-[1.5]">プラン</p>
      </div>
      <Frame17 />
    </div>
  );
}

function Table() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Table">
      <div aria-hidden="true" className="absolute border-0 border-[#ebebeb] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <BackgroundImageAndText1 text="&nbsp;" additionalClassNames="w-full" />
      </div>
    </div>
  );
}

function Table1() {
  return (
    <BackgroundImage15 additionalClassNames="h-[37px]">
      <BackgroundImageAndText1 text="値段" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table2() {
  return (
    <BackgroundImage15 additionalClassNames="h-[37px]">
      <BackgroundImageAndText1 text="所要時間" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table3() {
  return (
    <BackgroundImage15 additionalClassNames="h-[58px]">
      <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
        <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[1.2] relative shrink-0 text-[#111] text-[12px] text-center text-nowrap">
          <p className="mb-0">レスポンシブ</p>
          <p>対応</p>
        </div>
      </div>
    </BackgroundImage15>
  );
}

function Table4() {
  return (
    <BackgroundImage15 additionalClassNames="h-[51px]">
      <BackgroundImageAndText1 text="Co外注費" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table5() {
  return (
    <BackgroundImage15 additionalClassNames="h-[66px]">
      <BackgroundImageAndText1 text="案件コスト" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table6() {
  return (
    <BackgroundImage15 additionalClassNames="h-[66px]">
      <BackgroundImageAndText1 text="調査・分析" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table7() {
  return (
    <BackgroundImage15 additionalClassNames="h-[66px]">
      <BackgroundImageAndText1 text="コーディング" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table8() {
  return (
    <BackgroundImage15 additionalClassNames="h-[37px]">
      <BackgroundImageAndText1 text="納品" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table9() {
  return (
    <BackgroundImage15 additionalClassNames="h-[100px]">
      <BackgroundImageAndText1 text="その他" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Component1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[3px] pt-0 px-0 relative shrink-0 w-[86px]" data-name="項目">
      <Table />
      <Table1 />
      <Table2 />
      <Table3 />
      <Table4 />
      <Table5 />
      <Table6 />
      <Table7 />
      <Table8 />
      <Table9 />
    </div>
  );
}

function Table10() {
  return (
    <div className="h-[83px] relative rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full" data-name="Table" style={{ backgroundImage: "linear-gradient(rgba(0, 90, 236, 0.1) 0%, rgba(0, 90, 236, 0) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <BackgroundImage9>
        <span className="text-[#005aec] text-[18px]">ベーシック</span>
        <span className="text-[14px]">プラン</span>
      </BackgroundImage9>
    </div>
  );
}

function Table11() {
  return (
    <BackgroundImage15 additionalClassNames="h-[58px]">
      <BackgroundImageAndText4 text="不可" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table12() {
  return (
    <BackgroundImage15 additionalClassNames="h-[66px]">
      <BackgroundImageAndText4 text="画像コーディング" additionalClassNames="size-full" />
    </BackgroundImage15>
  );
}

function Table13() {
  return (
    <div className="bg-white h-[100px] relative rounded-bl-[24px] rounded-br-[24px] shrink-0 w-full" data-name="Table">
      <BackgroundImage16>
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[13px] text-center">
          <p className="mb-0">Figma makeを</p>
          <p className="mb-0">使って制作</p>
          <p className="mb-0">スピーディに</p>
          <p>制作することが可能</p>
        </div>
      </BackgroundImage16>
    </div>
  );
}

function Ailp() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[20px] shrink-0 w-[160px]" data-name="AILP">
      <div aria-hidden="true" className="absolute border-[3px] border-[rgba(1,98,255,0.2)] border-solid inset-[-3px] pointer-events-none rounded-[23px]" />
      <Table10 />
      <TableBackgroundImageAndText text="30万円" />
      <TableBackgroundImageAndText text="約1ヶ月〜" />
      <Table11 />
      <TableBackgroundImage additionalClassNames="h-[51px]" />
      <TableBackgroundImage1 text="1名" text1="デザイナー1名" />
      <TableBackgroundImage additionalClassNames="h-[66px]" />
      <Table12 />
      <TableBackgroundImageAndText text="figデータ/htmlデータ" />
      <Table13 />
    </div>
  );
}

function Table14() {
  return (
    <div className="h-[83px] relative rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full" data-name="Table" style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 0, 191, 0.08) 0%, rgba(255, 0, 191, 0.08) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border-[0px_0px_2px] border-solid border-white inset-0 pointer-events-none rounded-tl-[20px] rounded-tr-[20px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <BackgroundImage10 additionalClassNames="w-full">
          <span className="text-[#ff00bf] text-[18px]">プレミアム</span>
          <span className="text-[14px]">プラン</span>
        </BackgroundImage10>
      </div>
    </div>
  );
}

function Table15() {
  return (
    <TableBackgroundImage6>
      <div aria-hidden="true" className="absolute border-[0px_2px_0px_0px] border-solid border-white inset-[0_-1px_0_0] pointer-events-none" />
      <BackgroundImageAndText5 text="SPのみ" />
    </TableBackgroundImage6>
  );
}

function Table16() {
  return (
    <TableBackgroundImage6>
      <div aria-hidden="true" className="absolute border-0 border-solid border-white inset-0 pointer-events-none" />
      <BackgroundImageAndText5 text="レスポンシブ" />
    </TableBackgroundImage6>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex h-[37px] items-center relative shrink-0 w-full">
      <Table15 />
      <Table16 />
    </div>
  );
}

function Table17() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0" data-name="Table">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_1px_1px_0px] border-solid inset-[0_-0.5px_-0.5px_0] pointer-events-none" />
      <BackgroundImageAndText3 text="50万円" />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Table17 />
      <BackgroundImageAndText2 text="75万円" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <BackgroundImageAndText2 text="約2ヶ月〜" />
      <BackgroundImageAndText2 text="約2ヶ月半〜" />
    </div>
  );
}

function Table18() {
  return (
    <div className="bg-white h-[66px] relative shrink-0 w-full" data-name="Table">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <BackgroundImage5 text="基本画像コーディング" text1="一部テキストコーディング" />
    </div>
  );
}

function Table19() {
  return (
    <div className="bg-white h-[100px] relative rounded-bl-[24px] rounded-br-[24px] shrink-0 w-full" data-name="Table">
      <BackgroundImage5 text="商材ごとに適切な構成を考案" text1="柔軟な対応が可能" />
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[20px] shrink-0 w-[320px]" data-name="プレミアム">
      <div aria-hidden="true" className="absolute border-[3px] border-[rgba(255,0,191,0.2)] border-solid inset-[-3px] pointer-events-none rounded-[23px]" />
      <Table14 />
      <Frame2 />
      <Frame />
      <Frame1 />
      <TableBackgroundImage2 />
      <TableBackgroundImage3 />
      <TableBackgroundImage1 text="2名" text1="ディレクター1名、デザイナー1名" />
      <TableBackgroundImage1 text="有" text1="競合分析、他社LP分析、インサイト調査等" />
      <Table18 />
      <TableBackgroundImage4 />
      <Table19 />
    </div>
  );
}

function Table20() {
  return (
    <div className="h-[83px] relative rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full" data-name="Table" style={{ backgroundImage: "linear-gradient(rgba(127, 195, 2, 0.1) 0%, rgba(127, 195, 2, 0) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <BackgroundImage9>
        <span className="text-[#7fc302] text-[18px]">LPO</span>
        <span className="text-[14px]">プラン</span>
      </BackgroundImage9>
    </div>
  );
}

function Table21() {
  return (
    <TableBackgroundImage5>
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[0px] text-center">
        <p className="mb-0 text-[14px]">2名</p>
        <p className="text-[10px]">ディレクター1名、デザイナー1名</p>
      </div>
    </TableBackgroundImage5>
  );
}

function Table22() {
  return (
    <BackgroundImage13>
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[0px] text-center">
        <p className="mb-0 text-[14px]">有</p>
        <p className="mb-0 text-[10px]">ヒートマップ分析、</p>
        <p className="text-[10px]">他社LP分析等</p>
      </div>
    </BackgroundImage13>
  );
}

function Table23() {
  return (
    <TableBackgroundImage5>
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[13px] text-center tracking-[-0.52px]">
        <p className="mb-0">基本画像コーディング</p>
        <p>一部テキストコーディング</p>
      </div>
    </TableBackgroundImage5>
  );
}

function Table24() {
  return (
    <div className="bg-white h-[100px] relative rounded-bl-[24px] rounded-br-[24px] shrink-0 w-full" data-name="Table">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[6px] py-[8px] relative size-full">
          <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[13px] text-center">
            <p className="mb-0">ヒートマップ分析を中心に</p>
            <p className="mb-0">BU施策案を提案</p>
            <p>継続的な改善を目指す</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Lpo() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[20px] shrink-0 w-[176px]" data-name="LPO">
      <div aria-hidden="true" className="absolute border-[3px] border-[rgba(127,195,2,0.2)] border-solid inset-[-3px] pointer-events-none rounded-[23px]" />
      <Table20 />
      <TableBackgroundImageAndText text="月額30万円" />
      <TableBackgroundImageAndText text="約1ヶ月〜" />
      <TableBackgroundImage2 />
      <TableBackgroundImage3 />
      <Table21 />
      <Table22 />
      <Table23 />
      <TableBackgroundImage4 />
      <Table24 />
    </div>
  );
}

function Table25() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[16px] items-end justify-center left-0 p-[4px] top-[calc(50%+1.99px)] translate-y-[-50%]" data-name="Table">
      <Ailp />
      <Component2 />
      <Lpo />
    </div>
  );
}

function Table26() {
  return (
    <div className="basis-0 grow h-[612px] min-h-px min-w-px overflow-x-auto overflow-y-clip relative shrink-0" data-name="Table">
      <Table25 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex gap-[8px] items-end px-[24px] py-0 relative w-full">
          <Component1 />
          <Table26 />
        </div>
      </div>
    </div>
  );
}

function Plan() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[32px] items-center pb-[32px] pt-[64px] px-0 relative shrink-0 w-full" data-name="Plan">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full relative shrink-0 text-[#111] text-[28px] text-center tracking-[2.24px] w-[min-content]">
        <p className="leading-[1.5]">プラン</p>
      </div>
      <div className="relative shrink-0 w-full overflow-x-auto">
        <PlanTable />
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <BackgroundImage19>
      <g id="Frame 19">
        <circle cx="2.2" cy="2.2" fill="var(--fill-0, #7FC302)" id="Ellipse 7" r="2.2" />
        <line id="Line 10" stroke="url(#paint0_linear_1_4976)" strokeLinecap="round" strokeWidth="4" x1="14.4" x2="98.4" y1="2.4" y2="2.4" />
        <circle cx="110.6" cy="2.2" fill="var(--fill-0, #005AEC)" id="Ellipse 8" r="2.2" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4976" x1="12.4" x2="100.4" y1="4.9" y2="4.9">
          <stop stopColor="#7FC302" />
          <stop offset="1" stopColor="#005AEC" />
        </linearGradient>
      </defs>
    </BackgroundImage19>
  );
}

function HeadingH4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full" data-name="Heading / H2">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full relative shrink-0 text-[#111] text-[28px] text-center tracking-[2.24px] w-[min-content]">
        <p className="leading-[1.5]">ご利用の流れ</p>
      </div>
      <Frame18 />
    </div>
  );
}

function Step() {
  return (
    <BackgroundImage12>
      <path d={svgPaths.p31d0e900} fill="var(--fill-0, white)" id="Vector" />
      <path d={svgPaths.p330e0100} fill="var(--fill-0, white)" id="Vector_2" />
      <path d={svgPaths.p1ff7500} fill="var(--fill-0, white)" id="Vector_3" />
      <path d={svgPaths.pf497100} fill="var(--fill-0, white)" id="Vector_4" />
    </BackgroundImage12>
  );
}

function Component3() {
  return (
    <div className="h-[22.656px] relative shrink-0 w-[25.191px]" data-name="01">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.1908 22.656">
        <g id="01">
          <path d={svgPaths.p1e08ed00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1d4d9b00} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function ImageStep() {
  return (
    <ImageStepBackgroundImage>
      <Step />
      <Component3 />
    </ImageStepBackgroundImage>
  );
}

function Label3() {
  return (
    <div className="h-[63px] mb-[-36px] relative shrink-0 w-[70px] z-[2]" data-name="Label">
      <BackgroundImage6 />
      <BackgroundImage7 />
      <ImageStep />
    </div>
  );
}

function FlowStep01Text() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] mb-[-36px] relative rounded-[16px] shrink-0 w-full z-[1]" data-name="Flow_step_01_text">
      <div className="content-stretch flex items-start pl-[72px] pr-[9px] py-[20px] relative w-full">
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[18px] tracking-[-0.54px]">
          <p className="mb-0">まずはフォームを送信！</p>
          <p>LPチームのリソースなどを確認</p>
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pb-[36px] pt-0 px-0 relative shrink-0 w-full z-[2]">
      <Label3 />
      <FlowStep01Text />
    </div>
  );
}

function Step1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] isolate items-center max-w-[640px] mb-[-8px] relative shrink-0 w-full" data-name="Step">
      <Frame12 />
      <ArrowBackgroundImage />
    </div>
  );
}

function Component4() {
  return (
    <div className="h-[22.656px] relative shrink-0 w-[30.255px]" data-name="02">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.255 22.6561">
        <g id="02">
          <path d={svgPaths.p36608600} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2c829090} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function ImageStep1() {
  return (
    <ImageStepBackgroundImage>
      <StepBackgroundImage />
      <Component4 />
    </ImageStepBackgroundImage>
  );
}

function Label4() {
  return (
    <div className="h-[63px] mb-[-36px] relative shrink-0 w-[70px] z-[2]" data-name="Label">
      <BackgroundImage6 />
      <BackgroundImage7 />
      <ImageStep1 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pb-[36px] pt-0 px-0 relative shrink-0 w-full z-[2]">
      <Label4 />
      <BackgroundImageAndText6 text="顧客提案・受注" />
    </div>
  );
}

function Step2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] isolate items-center max-w-[640px] mb-[-8px] relative shrink-0 w-full" data-name="Step">
      <Frame19 />
      <ArrowBackgroundImage />
    </div>
  );
}

function Component5() {
  return (
    <div className="h-[22.656px] relative shrink-0 w-[30.479px]" data-name="03">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.4789 22.6561">
        <g id="03">
          <path d={svgPaths.p27fc6200} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2c829090} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function ImageStep2() {
  return (
    <ImageStepBackgroundImage>
      <StepBackgroundImage />
      <Component5 />
    </ImageStepBackgroundImage>
  );
}

function Label5() {
  return (
    <div className="h-[63px] mb-[-36px] relative shrink-0 w-[70px] z-[2]" data-name="Label">
      <BackgroundImage6 />
      <BackgroundImage7 />
      <ImageStep2 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pb-[36px] pt-0 px-0 relative shrink-0 w-full z-[2]">
      <Label5 />
      <BackgroundImageAndText6 text="LPチームによる調査・分析" />
    </div>
  );
}

function Step3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] isolate items-center max-w-[640px] mb-[-8px] relative shrink-0 w-full" data-name="Step">
      <Frame20 />
      <ArrowBackgroundImage />
    </div>
  );
}

function Component9() {
  return (
    <div className="h-[22.656px] relative shrink-0 w-[31.183px]" data-name="04">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.1828 22.6561">
        <g id="04">
          <path d={svgPaths.pb98a5f0} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2c829090} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function ImageStep3() {
  return (
    <ImageStepBackgroundImage>
      <StepBackgroundImage />
      <Component9 />
    </ImageStepBackgroundImage>
  );
}

function Label6() {
  return (
    <div className="h-[63px] mb-[-36px] relative shrink-0 w-[70px] z-[2]" data-name="Label">
      <BackgroundImage6 />
      <BackgroundImage7 />
      <ImageStep3 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pb-[36px] pt-0 px-0 relative shrink-0 w-full z-[2]">
      <Label6 />
      <BackgroundImageAndText6 text="制作開始〜納品" />
    </div>
  );
}

function Step4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] isolate items-center max-w-[640px] mb-[-8px] relative shrink-0 w-full" data-name="Step">
      <Frame21 />
      <ArrowBackgroundImage />
    </div>
  );
}

function Component10() {
  return (
    <div className="h-[22.656px] relative shrink-0 w-[30.447px]" data-name="05">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.4468 22.6561">
        <g id="05">
          <path d={svgPaths.p2581a300} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2c829090} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function ImageStep4() {
  return (
    <ImageStepBackgroundImage>
      <StepBackgroundImage />
      <Component10 />
    </ImageStepBackgroundImage>
  );
}

function Label7() {
  return (
    <div className="h-[63px] mb-[-36px] relative shrink-0 w-[70px] z-[2]" data-name="Label">
      <BackgroundImage6 />
      <BackgroundImage7 />
      <ImageStep4 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col isolate items-start pb-[36px] pt-0 px-0 relative shrink-0 w-full z-[2]">
      <Label7 />
      <BackgroundImageAndText6 text="配信・効果実績を確認" />
    </div>
  );
}

function Step5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] isolate items-center max-w-[640px] mb-[-8px] relative shrink-0 w-full" data-name="Step">
      <Frame22 />
    </div>
  );
}

function Flow() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[8px] pt-0 px-0 relative shrink-0 w-full" data-name="Flow">
      <Step1 />
      <Step2 />
      <Step3 />
      <Step4 />
      <Step5 />
    </div>
  );
}

function Component06Flow() {
  return (
    <div className="relative shrink-0 w-full" data-name="06_Flow" style={{ backgroundImage: "linear-gradient(rgb(255, 255, 255) 0%, rgb(229, 243, 216) 20.192%, rgb(240, 240, 240) 50.962%, rgb(219, 232, 253) 77.885%, rgb(240, 240, 240) 100%)" }}>
      <BackgroundImage21>
        <HeadingH4 />
        <Flow />
      </BackgroundImage21>
    </div>
  );
}

function Frame23() {
  return (
    <BackgroundImage19>
      <g id="Frame 19">
        <circle cx="2.2" cy="2.2" fill="var(--fill-0, #FFC943)" id="Ellipse 7" r="2.2" />
        <line id="Line 10" stroke="url(#paint0_linear_1_4921)" strokeLinecap="round" strokeWidth="4" x1="14.4" x2="98.4" y1="2.4" y2="2.4" />
        <circle cx="110.6" cy="2.2" fill="var(--fill-0, #FF00BF)" id="Ellipse 8" r="2.2" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4921" x1="12.4" x2="100.4" y1="4.9" y2="4.9">
          <stop stopColor="#FFC943" />
          <stop offset="1" stopColor="#FF00BF" />
        </linearGradient>
      </defs>
    </BackgroundImage19>
  );
}

function HeadingH5() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full" data-name="Heading / H2">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full relative shrink-0 text-[#111] text-[28px] text-center tracking-[2.24px] w-[min-content]">
        <p className="leading-[1.5]">よくある質問</p>
      </div>
      <Frame23 />
    </div>
  );
}

function Button() {
  return (
    <a className="bg-[#f0f0f0] content-stretch cursor-pointer flex items-center justify-between px-[24px] py-[8px] relative rounded-[24px] shrink-0 w-[210px]" data-name="Button" href="https://secretive-wrinkle-762.notion.site/LP-1c2235b9a4c080fba2d1d677cb5d6f9d?pvs=143">
      <div aria-hidden="true" className="absolute border border-[#111] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#111] text-[16px] text-center text-nowrap tracking-[0.64px]">
        <p className="leading-[1.5]">制作フローはこちら </p>
      </div>
      <div className="h-[12px] relative shrink-0 w-[6px]">
        <div className="absolute inset-[-5.83%_-11.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 13.4">
            <path d="M0.7 0.7L6.7 6.7L0.7 12.7" id="Vector 4" stroke="var(--stroke-0, #111111)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <FaqACircleBackgroundImage />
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

function Faq() {
  return (
    <FaqBackgroundImage>
      <FaqACircleTitle />
      <ButtonBackgroundImage />
    </FaqBackgroundImage>
  );
}

function FaqText() {
  return (
    <BackgroundImage11>
      <p className="basis-0 font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow leading-[2] min-h-px min-w-px relative shrink-0 text-[#111] text-[14px]">
        申し訳ございませんが、お断りさせていただいております。LPチームは少数精鋭で制作を行っております。
        <br aria-hidden="true" />
        限られた人員の中できちんと会社の利益を生むチームになるため、値下げはご遠慮ください。
      </p>
    </BackgroundImage11>
  );
}

function Faq1() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center relative rounded-[24px] shrink-0 w-[335px]" data-name="FAQ">
      <Faq />
      <FaqText />
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <FaqACircleBackgroundImage />
    </div>
  );
}

function FaqACircleTitle1() {
  return (
    <div className="basis-0 content-stretch flex gap-[16px] grow items-center leading-[0] min-h-px min-w-px relative shrink-0" data-name="FAQ_A_circle + title">
      <Group1 />
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
        <p className="leading-[1.5]">制作にかかる期間は？</p>
      </div>
    </div>
  );
}

function Faq2() {
  return (
    <FaqBackgroundImage>
      <FaqACircleTitle1 />
      <ButtonBackgroundImage />
    </FaqBackgroundImage>
  );
}

function Faq3() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center relative rounded-[24px] shrink-0 w-[335px]" data-name="FAQ">
      <Faq2 />
      <FaqTextBackgroundImage text="ベーシックプランは約1ヶ月、プレミアムプランのSP制作は約2ヶ月、レスポンシブは約2ヶ月半からとなります。LPOは大体月1回程度回すことが可能です。" text1="しかし顧客のレスの速さや修正の量で大きく左右されますので、その点はご了承くださいませ。" />
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <FaqACircleBackgroundImage />
    </div>
  );
}

function FaqACircleTitle2() {
  return (
    <div className="basis-0 content-stretch flex gap-[16px] grow items-center leading-[0] min-h-px min-w-px relative shrink-0" data-name="FAQ_A_circle + title">
      <Group2 />
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
        <p className="mb-0">アポに</p>
        <p>同席してくれますか？</p>
      </div>
    </div>
  );
}

function Faq4() {
  return (
    <FaqBackgroundImage>
      <FaqACircleTitle2 />
      <ButtonBackgroundImage />
    </FaqBackgroundImage>
  );
}

function Faq5() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center relative rounded-[24px] shrink-0 w-[335px]" data-name="FAQ">
      <Faq4 />
      <FaqTextBackgroundImage1 text="申し訳ございませんが、お断りさせていただいております。" text1="LPチームは少数精鋭で複数案件を同時に担当しております。（一人当たり10/Q案件以上）" text2="アポに参加してしまうと制作するリソースが足りなくなってしまうため、一律でお断りさせていただいております。" />
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <FaqACircleBackgroundImage />
    </div>
  );
}

function FaqACircleTitle3() {
  return (
    <div className="basis-0 content-stretch flex gap-[16px] grow items-center leading-[0] min-h-px min-w-px relative shrink-0" data-name="FAQ_A_circle + title">
      <Group3 />
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
        <p className="leading-[1.5]">提案に使いたいので改善案を先に出してください</p>
      </div>
    </div>
  );
}

function Faq6() {
  return (
    <FaqBackgroundImage>
      <FaqACircleTitle3 />
      <ButtonBackgroundImage />
    </FaqBackgroundImage>
  );
}

function Faq7() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center relative rounded-[24px] shrink-0 w-[335px]" data-name="FAQ">
      <Faq6 />
      <FaqTextBackgroundImage1 text="申し訳ございませんが、お断りさせていただいております。" text1="以前ご対応させていただいた際に、失注だったにも関わらず、提案した改善案だけインハウスで実装されてしまった背景があります。" text2="ACE利益を守るためにも、ご了承くださいませ。" />
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <FaqACircleBackgroundImage />
    </div>
  );
}

function FaqACircleTitle4() {
  return (
    <div className="basis-0 content-stretch flex gap-[16px] grow items-center leading-[0] min-h-px min-w-px relative shrink-0" data-name="FAQ_A_circle + title">
      <Group4 />
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
        <p className="mb-0">なぜデザイン修正は</p>
        <p>2回までなのですか？</p>
      </div>
    </div>
  );
}

function Faq8() {
  return (
    <FaqBackgroundImage>
      <FaqACircleTitle4 />
      <ButtonBackgroundImage />
    </FaqBackgroundImage>
  );
}

function Faq9() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center relative rounded-[24px] shrink-0 w-[335px]" data-name="FAQ">
      <Faq8 />
      <FaqTextBackgroundImage text="デザインの修正回数が増え続けると、どうしても納品が遅れてしまいます。" text1="私たちは代理店として効果を追っています。早く納品し配信することが一番の効果改善につながると考えているので、スケジュールやルールの厳守をお願いいたします。" />
    </div>
  );
}

function Group5() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <FaqACircleBackgroundImage />
    </div>
  );
}

function FaqACircleTitle5() {
  return (
    <div className="basis-0 content-stretch flex gap-[16px] grow items-center leading-[0] min-h-px min-w-px relative shrink-0" data-name="FAQ_A_circle + title">
      <Group5 />
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
        <p className="mb-0">どんな業種の</p>
        <p>実績が多いですか？</p>
      </div>
    </div>
  );
}

function Faq10() {
  return (
    <FaqBackgroundImage>
      <FaqACircleTitle5 />
      <ButtonBackgroundImage />
    </FaqBackgroundImage>
  );
}

function FaqText1() {
  return (
    <BackgroundImage11>
      <div className="basis-0 font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow leading-[2] min-h-px min-w-px relative shrink-0 text-[#111] text-[0px] text-[14px]">
        <p className="mb-0">教育、金融、通販など幅広い業種の実績があります。</p>
        <p className="mb-0">実績集もございますので、ぜひご確認ください。</p>
        <a className="[text-decoration-skip-ink:none] [text-underline-position:from-font] block cursor-pointer decoration-solid underline" href="https://www.canva.com/design/DAG3zIi5Hoo/Pg6U9AXbrX8K2fWUI0Nugw/edit?utm_content=DA[…]m_campaign=designshare&utm_medium=link2&utm_source=sharebutton">
          ▶︎ナレッジ倉庫
        </a>
      </div>
    </BackgroundImage11>
  );
}

function Faq11() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center relative rounded-[24px] shrink-0 w-[335px]" data-name="FAQ">
      <Faq10 />
      <FaqText1 />
    </div>
  );
}

function Group6() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <FaqACircleBackgroundImage />
    </div>
  );
}

function FaqACircleTitle6() {
  return (
    <div className="basis-0 content-stretch flex gap-[16px] grow items-center leading-[0] min-h-px min-w-px relative shrink-0" data-name="FAQ_A_circle + title">
      <Group6 />
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px] text-left">
        <p className="mb-0">ベーシックプランで</p>
        <p>どこまで対応してもらえますか？</p>
      </div>
    </div>
  );
}

function Faq12() {
  return (
    <FaqBackgroundImage>
      <FaqACircleTitle6 />
      <ButtonBackgroundImage />
    </FaqBackgroundImage>
  );
}

function FaqText2() {
  return (
    <BackgroundImage11>
      <div className="basis-0 font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow leading-[2] min-h-px min-w-px relative shrink-0 text-[#111] text-[14px] text-left">
        <p className="mb-0">ベーシックプランは最もお手頃なプランですが、ご依頼内容によっては追加料金や追加の制作日数が発生する場合がございます。</p>
        <p>その際は、事前にご説明・お見積りを行いますので、LPチームにご相談ください。</p>
      </div>
    </BackgroundImage11>
  );
}

function Faq13() {
  return (
    <button className="bg-[rgba(255,255,255,0.9)] content-stretch cursor-pointer flex flex-col items-center p-0 relative rounded-[24px] shrink-0 w-[335px]" data-name="FAQ">
      <Faq12 />
      <FaqText2 />
    </button>
  );
}

function Faq14() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full" data-name="FAQ">
      <FAQItem
        question={
          <>
            <Group />
            <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
              <p className="mb-0">値下げ交渉は</p>
              <p>可能ですか？</p>
            </div>
          </>
        }
        answer={
          <BackgroundImage11>
            <p className="basis-0 font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow leading-[2] min-h-px min-w-px relative shrink-0 text-[#111] text-[14px]">
              申し訳ございませんが、お断りさせていただいております。LPチームは少数精鋭で制作を行っております。
              <br aria-hidden="true" />
              限られた人員の中できちんと会社の利益を生むチームになるため、値下げはご遠慮ください。
            </p>
          </BackgroundImage11>
        }
      />
      <FAQItem
        question={
          <>
            <Group1 />
            <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
              <p className="leading-[1.5]">制作にかかる期間は？</p>
            </div>
          </>
        }
        answer={
          <FaqTextBackgroundImage text="ベーシックプランは約1ヶ月、プレミアムプランのSP制作は約2ヶ月、レスポンシブは約2ヶ月半からとなります。LPOは大体月1回程度回すことが可能です。" text1="しかし顧客のレスの速さや修正の量で大きく左右されますので、その点はご了承くださいませ。" />
        }
      />
      <FAQItem
        question={
          <>
            <Group2 />
            <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
              <p className="mb-0">アポに</p>
              <p>同席してくれますか？</p>
            </div>
          </>
        }
        answer={
          <FaqTextBackgroundImage1 text="申し訳ございませんが、お断りさせていただいております。" text1="LPチームは少数精鋭で複数案件を同時に担当しております。（一人当たり10/Q案件以上）" text2="アポに参加してしまうと制作するリソースが足りなくなってしまうため、一律でお断りさせていただいております。" />
        }
      />
      <FAQItem
        question={
          <>
            <Group3 />
            <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
              <p className="leading-[1.5]">提案に使いたいので改善案を先に出してください</p>
            </div>
          </>
        }
        answer={
          <FaqTextBackgroundImage1 text="申し訳ございませんが、お断りさせていただいております。" text1="以前ご対応させていただいた際に、失注だったにも関わらず、提案した改善案だけインハウスで実装されてしまった背景があります。" text2="ACE利益を守るためにも、ご了承くださいませ。" />
        }
      />
      <FAQItem
        question={
          <>
            <Group4 />
            <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
              <p className="mb-0">なぜデザイン修正は</p>
              <p>2回までなのですか？</p>
            </div>
          </>
        }
        answer={
          <FaqTextBackgroundImage text="デザインの修正回数が増え続けると、どうしても納品が遅れてしまいます。" text1="私たちは代理店として効果を追っています。早く納品し配信することが一番の効果改善につながると考えているので、スケジュールやルールの厳守をお願いいたします。" />
        }
      />
      <FAQItem
        question={
          <>
            <Group5 />
            <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px]">
              <p className="mb-0">どんな業種の</p>
              <p>実績が多いですか？</p>
            </div>
          </>
        }
        answer={
          <BackgroundImage11>
            <div className="basis-0 font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow leading-[2] min-h-px min-w-px relative shrink-0 text-[#111] text-[0px] text-[14px]">
              <p className="mb-0">教育、金融、通販など幅広い業種の実績があります。</p>
              <p className="mb-0">実績集もございますので、ぜひご確認ください。</p>
              <a className="[text-decoration-skip-ink:none] [text-underline-position:from-font] block cursor-pointer decoration-solid underline" href="https://www.canva.com/design/DAG3zIi5Hoo/Pg6U9AXbrX8K2fWUI0Nugw/edit?utm_content=DA[…]m_campaign=designshare&utm_medium=link2&utm_source=sharebutton">
                ▶︎ナレッジ倉庫
              </a>
            </div>
          </BackgroundImage11>
        }
      />
      <FAQItem
        question={
          <>
            <Group6 />
            <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[16px] text-left">
              <p className="mb-0">ベーシックプランで</p>
              <p>どこまで対応してもらえますか？</p>
            </div>
          </>
        }
        answer={
          <BackgroundImage11>
            <div className="basis-0 font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow leading-[2] min-h-px min-w-px relative shrink-0 text-[#111] text-[14px] text-left">
              <p className="mb-0">ベーシックプランは最もお手頃なプランですが、ご依頼内容によっては追加料金や追加の制作日数が発生する場合がございます。</p>
              <p>その際は、事前にご説明・お見積りを行いますので、LPチームにご相談ください。</p>
            </div>
          </BackgroundImage11>
        }
      />
    </div>
  );
}

function Component07Faq() {
  return (
    <div className="bg-gradient-to-b from-[#f0f0f0] relative shrink-0 to-[#ffffff] via-[#f0f0f0] via-[97.731%] w-full" data-name="07_FAQ">
      <BackgroundImage21>
        <HeadingH5 />
        <Button />
        <Faq14 />
      </BackgroundImage21>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex gap-[8px] items-end justify-center relative shrink-0 z-[2]">
      <BackgroundImage />
      <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[#111] text-[15px] text-center text-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        フォームを送信するだけ
      </p>
      <BackgroundImage1 />
    </div>
  );
}

function Cta2() {
  return (
    <div className="bg-white max-w-[1080px] relative shrink-0 w-full" data-name="CTA">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] isolate items-center max-w-[inherit] pb-[64px] pt-[32px] px-[24px] relative w-full">
          <Frame24 />
          <div className="max-w-[440px] w-full z-[1]">
            <CTAButton />
          </div>
        </div>
      </div>
    </div>
  );
}

function Component09Footer() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="09_Footer">
      <div aria-hidden="true" className="absolute border-[#333] border-[1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[46px] py-[12px] relative w-full">
          <p className="font-['Noto_Sans_CJK_JP:DemiLight',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[10px] text-center text-nowrap tracking-[0.8px]">Copyright © CyberACE, Inc. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  );
}

function Mobile() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center overflow-x-clip overflow-y-auto relative shrink-0 w-full" data-name="Mobile">
      <Component01Fv />
      <Component02Problem />
      <Component03Solution />
      <Cta1 />
      <Component04Point />
      <Component05Voice />
      <Cta1 />
      <Plan />
      <Component06Flow />
      <Component07Faq />
      <Cta2 />
      <Component09Footer />
    </div>
  );
}

export default function Mobile1() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col items-center relative size-full" data-name="Mobile">
      <Mobile />
    </div>
  );
}