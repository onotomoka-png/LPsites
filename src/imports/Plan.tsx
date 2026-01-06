import clsx from "clsx";

function TableBackgroundImage6({ children }: React.PropsWithChildren<{}>) {
  return (
    <div style={{ backgroundImage: "linear-gradient(0deg, rgba(255, 0, 191, 0) 0%, rgba(255, 0, 191, 0.08) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} className="basis-0 grow min-h-px min-w-px relative shrink-0">
      {children}
    </div>
  );
}

function BackgroundImage6({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">{children}</div>
    </div>
  );
}

function BackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">{children}</div>
    </div>
  );
}
type BackgroundImage5Props = {
  additionalClassNames?: string;
};

function TableBackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage5 additionalClassNames="h-[66px]">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">{children}</div>
      </div>
    </BackgroundImage5>
  );
}

function BackgroundImage4({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage5>
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">{children}</div>
      </div>
    </BackgroundImage5>
  );
}
type BackgroundImage3Props = {
  additionalClassNames?: string;
};

function BackgroundImage3({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage3Props>) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center p-[12px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#111] text-[0px] text-center text-nowrap">
        <p className="leading-[1.2]">{children}</p>
      </div>
    </div>
  );
}

function BackgroundImage2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <BackgroundImage3 additionalClassNames="size-full">{children}</BackgroundImage3>
    </div>
  );
}

function TableBackgroundImage4() {
  return (
    <BackgroundImage4>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="leading-[1.5]">{` htmlデータ`}</p>
      </div>
    </BackgroundImage4>
  );
}
type BackgroundImage1Props = {
  text: string;
  text1: string;
};

function BackgroundImage1({ text, text1 }: BackgroundImage1Props) {
  return (
    <BackgroundImage6>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[1.5] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </BackgroundImage6>
  );
}
type TableBackgroundImage3Props = {
  additionalClassNames?: string;
};

function TableBackgroundImage3({ additionalClassNames = "" }: TableBackgroundImage3Props) {
  return (
    <BackgroundImage5>
      <BackgroundImage text="有" text1="約10万円" additionalClassNames="w-full" />
    </BackgroundImage5>
  );
}
type TableBackgroundImage2Props = {
  additionalClassNames?: string;
};

function TableBackgroundImage2({ additionalClassNames = "" }: TableBackgroundImage2Props) {
  return (
    <BackgroundImage5 additionalClassNames="h-[58px]">
      <BackgroundImageAndText3 text="可" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}
type BackgroundImageAndText4Props = {
  text: string;
};

function BackgroundImageAndText4({ text }: BackgroundImageAndText4Props) {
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
type BackgroundImageProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function BackgroundImage({ text, text1, additionalClassNames = "" }: BackgroundImageProps) {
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
    <BackgroundImage5 additionalClassNames="h-[66px]">
      <BackgroundImage text={text} text1={text1} additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}
type TableBackgroundImageProps = {
  additionalClassNames?: string;
};

function TableBackgroundImage({ additionalClassNames = "" }: TableBackgroundImageProps) {
  return (
    <BackgroundImage5 additionalClassNames={additionalClassNames}>
      <BackgroundImageAndText3 text="無" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}
type BackgroundImageAndText3Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText3({ text, additionalClassNames = "" }: BackgroundImageAndText3Props) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center px-[12px] py-[8px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="leading-[1.5]">{text}</p>
      </div>
    </div>
  );
}
type BackgroundImageAndText2Props = {
  text: string;
};

function BackgroundImageAndText2({ text }: BackgroundImageAndText2Props) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <BackgroundImageAndText3 text={text} additionalClassNames="w-full" />
    </div>
  );
}
type BackgroundImageAndText1Props = {
  text: string;
};

function BackgroundImageAndText1({ text }: BackgroundImageAndText1Props) {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <BackgroundImageAndText2 text={text} />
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
      <BackgroundImageAndText2 text={text} />
    </div>
  );
}
type BackgroundImageAndTextProps = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText({ text, additionalClassNames = "" }: BackgroundImageAndTextProps) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center p-[12px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#111] text-[12px] text-center text-nowrap">
        <p className="leading-[1.2]">{text}</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[4.4px] relative shrink-0 w-[112.8px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 112.8 4.4">
        <g id="Frame 19">
          <circle cx="2.2" cy="2.2" fill="var(--fill-0, #005AEC)" id="Ellipse 7" r="2.2" />
          <line id="Line 10" stroke="url(#paint0_linear_5_1581)" strokeLinecap="round" strokeWidth="4" x1="14.4" x2="98.4" y1="2.4" y2="2.4" />
          <circle cx="110.6" cy="2.2" fill="var(--fill-0, #FF00BF)" id="Ellipse 8" r="2.2" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_5_1581" x1="12.4" x2="100.4" y1="4.9" y2="4.9">
            <stop stopColor="#005AEC" />
            <stop offset="1" stopColor="#FF00BF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function HeadingH() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full" data-name="Heading / H2">
      <div className="flex flex-col font-['Noto_Sans_JP:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full relative shrink-0 text-[#111] text-[28px] text-center tracking-[2.24px] w-[min-content]">
        <p className="leading-[1.5]">プラン</p>
      </div>
      <Frame3 />
    </div>
  );
}

function Table() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Table">
      <div aria-hidden="true" className="absolute border-0 border-[#ebebeb] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <BackgroundImageAndText text="&nbsp;" additionalClassNames="w-full" />
      </div>
    </div>
  );
}

function Table1() {
  return (
    <BackgroundImage5 additionalClassNames="h-[37px]">
      <BackgroundImageAndText text="値段" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table2() {
  return (
    <BackgroundImage5 additionalClassNames="h-[37px]">
      <BackgroundImageAndText text="所要時間" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table3() {
  return (
    <BackgroundImage5 additionalClassNames="h-[58px]">
      <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
        <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[1.2] relative shrink-0 text-[#111] text-[12px] text-center text-nowrap">
          <p className="mb-0">レスポンシブ</p>
          <p>対応</p>
        </div>
      </div>
    </BackgroundImage5>
  );
}

function Table4() {
  return (
    <BackgroundImage5 additionalClassNames="h-[51px]">
      <BackgroundImageAndText text="Co外注費" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table5() {
  return (
    <BackgroundImage5 additionalClassNames="h-[66px]">
      <BackgroundImageAndText text="案件コスト" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table6() {
  return (
    <BackgroundImage5 additionalClassNames="h-[66px]">
      <BackgroundImageAndText text="調査・分析" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table7() {
  return (
    <BackgroundImage5 additionalClassNames="h-[66px]">
      <BackgroundImageAndText text="コーディング" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table8() {
  return (
    <BackgroundImage5 additionalClassNames="h-[37px]">
      <BackgroundImageAndText text="納品" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table9() {
  return (
    <BackgroundImage5 additionalClassNames="h-[100px]">
      <BackgroundImageAndText text="その他" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Component() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-[86px]" data-name="項目">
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
      <BackgroundImage2>
        <span className="text-[#005aec] text-[18px]">ベーシック</span>
        <span className="text-[14px]">プラン</span>
      </BackgroundImage2>
    </div>
  );
}

function Table11() {
  return (
    <BackgroundImage5 additionalClassNames="h-[58px]">
      <BackgroundImageAndText3 text="不可" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table12() {
  return (
    <BackgroundImage5 additionalClassNames="h-[66px]">
      <BackgroundImageAndText3 text="画像コーディング" additionalClassNames="size-full" />
    </BackgroundImage5>
  );
}

function Table13() {
  return (
    <div className="bg-white h-[100px] relative rounded-bl-[24px] rounded-br-[24px] shrink-0 w-full" data-name="Table">
      <BackgroundImage6>
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[13px] text-center">
          <p className="mb-0">Figma makeを</p>
          <p className="mb-0">使って制作</p>
          <p className="mb-0">スピーディに</p>
          <p>制作することが可能</p>
        </div>
      </BackgroundImage6>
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
    <div className="relative rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full" data-name="Table" style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 0, 191, 0.08) 0%, rgba(255, 0, 191, 0.08) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border-[0px_0px_2px] border-solid border-white inset-0 pointer-events-none rounded-tl-[20px] rounded-tr-[20px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <BackgroundImage3 additionalClassNames="w-full">
          <span className="text-[#ff00bf] text-[18px]">プレミアム</span>
          <span className="text-[14px]">プラン</span>
        </BackgroundImage3>
      </div>
    </div>
  );
}

function Table15() {
  return (
    <TableBackgroundImage6>
      <div aria-hidden="true" className="absolute border-[0px_2px_0px_0px] border-solid border-white inset-[0_-1px_0_0] pointer-events-none" />
      <BackgroundImageAndText4 text="SPのみ" />
    </TableBackgroundImage6>
  );
}

function Table16() {
  return (
    <TableBackgroundImage6>
      <div aria-hidden="true" className="absolute border-0 border-solid border-white inset-0 pointer-events-none" />
      <BackgroundImageAndText4 text="レスポンシブ" />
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
      <BackgroundImageAndText2 text="50万円" />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Table17 />
      <BackgroundImageAndText1 text="75万円" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <BackgroundImageAndText1 text="約2ヶ月〜" />
      <BackgroundImageAndText1 text="約2ヶ月半〜" />
    </div>
  );
}

function Table18() {
  return (
    <div className="bg-white h-[66px] relative shrink-0 w-full" data-name="Table">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <BackgroundImage1 text="基本画像コーディング" text1="一部テキストコーディング" />
    </div>
  );
}

function Table19() {
  return (
    <div className="bg-white h-[100px] relative rounded-bl-[24px] rounded-br-[24px] shrink-0 w-full" data-name="Table">
      <BackgroundImage1 text="商材ごとに適切な構成を考案" text1="柔軟な対応が可能" />
    </div>
  );
}

function Component1() {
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
      <BackgroundImage2>
        <span className="text-[#7fc302] text-[18px]">LPO</span>
        <span className="text-[14px]">プラン</span>
      </BackgroundImage2>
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
    <BackgroundImage4>
      <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[0px] text-center">
        <p className="mb-0 text-[14px]">有</p>
        <p className="mb-0 text-[10px]">ヒートマップ分析、</p>
        <p className="text-[10px]">他社LP分析等</p>
      </div>
    </BackgroundImage4>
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
      <Component1 />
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

function Frame4() {
  return (
    <div className="content-stretch flex gap-[8px] items-end px-[24px] py-0 relative shrink-0 w-[690px]">
      <Component />
      <Table26 />
    </div>
  );
}

export default function Plan() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center pb-[32px] pt-[64px] px-0 relative size-full" data-name="Plan">
      <HeadingH />
      <Frame4 />
    </div>
  );
}