import clsx from "clsx";
import Frame28 from "./Frame28";

function TableBackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div style={{ backgroundImage: "linear-gradient(0deg, rgba(255, 0, 191, 0) 0%, rgba(255, 0, 191, 0.08) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} className="basis-0 grow min-h-px min-w-px relative shrink-0">
      {children}
    </div>
  );
}

function BackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">{children}</div>
    </div>
  );
}

function BackgroundImage4({ children, additionalClassNames = "" }: React.PropsWithChildren<{ additionalClassNames?: string }>) {
  return (
    <div className={clsx("bg-white relative shrink-0 w-full", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">{children}</div>
    </div>
  );
}

function LpoTableBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage4 additionalClassNames="h-[66px]">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">{children}</div>
      </div>
    </BackgroundImage4>
  );
}

function BackgroundImage3({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage4>
      <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">{children}</div>
      </div>
    </BackgroundImage4>
  );
}

type BackgroundImage2Props = {
  additionalClassNames?: string;
};

function BackgroundImage2({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage2Props>) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center p-[12px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#111] text-[0px] text-center text-nowrap">
        <p className="leading-[1.2]">{children}</p>
      </div>
    </div>
  );
}

function BackgroundImage1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <BackgroundImage2 additionalClassNames="size-full">{children}</BackgroundImage2>
    </div>
  );
}

function TableBackgroundImage4() {
  return (
    <BackgroundImage3>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="leading-[1.5]">{` htmlデータ`}</p>
      </div>
    </BackgroundImage3>
  );
}

type Component1BackgroundImageProps = {
  text: string;
  text1: string;
};

function Component1BackgroundImage({ text, text1 }: Component1BackgroundImageProps) {
  return (
    <BackgroundImage5>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[1.5] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </BackgroundImage5>
  );
}

type TableBackgroundImage3Props = {
  additionalClassNames?: string;
};

function TableBackgroundImage3({ additionalClassNames = "" }: TableBackgroundImage3Props) {
  return (
    <BackgroundImage4>
      <BackgroundImage text="有" text1="約10万円" additionalClassNames="w-full" />
    </BackgroundImage4>
  );
}

type TableBackgroundImage2Props = {
  additionalClassNames?: string;
};

function TableBackgroundImage2({ additionalClassNames = "" }: TableBackgroundImage2Props) {
  return (
    <BackgroundImage4 additionalClassNames="h-[58px]">
      <BackgroundImageAndText2 text="可" additionalClassNames="size-full" />
    </BackgroundImage4>
  );
}

type Frame11BackgroundImageAndTextProps = {
  text: string;
};

function Frame11BackgroundImageAndText({ text }: Frame11BackgroundImageAndTextProps) {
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
    <BackgroundImage4 additionalClassNames="h-[66px]">
      <BackgroundImage text={text} text1={text1} additionalClassNames="size-full" />
    </BackgroundImage4>
  );
}

type TableBackgroundImageProps = {
  additionalClassNames?: string;
};

function TableBackgroundImage({ additionalClassNames = "" }: TableBackgroundImageProps) {
  return (
    <BackgroundImage4 additionalClassNames={additionalClassNames}>
      <BackgroundImageAndText2 text="無" additionalClassNames="size-full" />
    </BackgroundImage4>
  );
}

type BackgroundImageAndText2Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText2({ text, additionalClassNames = "" }: BackgroundImageAndText2Props) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center px-[12px] py-[8px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#111] text-[14px] text-center text-nowrap">
        <p className="leading-[1.5]">{text}</p>
      </div>
    </div>
  );
}

type BackgroundImageAndText1Props = {
  text: string;
};

function BackgroundImageAndText1({ text }: BackgroundImageAndText1Props) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <BackgroundImageAndText2 text={text} additionalClassNames="w-full" />
    </div>
  );
}

type BackgroundImageAndTextProps = {
  text: string;
};

function BackgroundImageAndText({ text }: BackgroundImageAndTextProps) {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <BackgroundImageAndText1 text={text} />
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
      <BackgroundImageAndText1 text={text} />
    </div>
  );
}

function Ailp() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[20px] shrink-0 w-[160px]" data-name="AILP">
      <div aria-hidden="true" className="absolute border-[3px] border-[rgba(1,98,255,0.2)] border-solid inset-[-3px] pointer-events-none rounded-[23px]" />
      <div className="h-[83px] relative rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full" data-name="Table" style={{ backgroundImage: "linear-gradient(rgba(0, 90, 236, 0.1) 0%, rgba(0, 90, 236, 0) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
        <BackgroundImage1>
          <span className="text-[#005aec] text-[18px]">ベーシック</span>
          <span className="text-[14px]">プラン</span>
        </BackgroundImage1>
      </div>
      <TableBackgroundImageAndText text="30万円" />
      <TableBackgroundImageAndText text="約1ヶ月〜" />
      <BackgroundImage4 additionalClassNames="h-[58px]">
        <BackgroundImageAndText2 text="不可" additionalClassNames="size-full" />
      </BackgroundImage4>
      <TableBackgroundImage additionalClassNames="h-[51px]" />
      <TableBackgroundImage1 text="1名" text1="デザイナー1名" />
      <TableBackgroundImage additionalClassNames="h-[66px]" />
      <BackgroundImage4 additionalClassNames="h-[66px]">
        <BackgroundImageAndText2 text="画像コーディング" additionalClassNames="size-full" />
      </BackgroundImage4>
      <TableBackgroundImageAndText text="figデータ/htmlデータ" />
      <div className="bg-white h-[100px] relative rounded-bl-[24px] rounded-br-[24px] shrink-0 w-full" data-name="Table">
        <BackgroundImage5>
          <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[13px] text-center">
            <p className="mb-0">Figma makeを</p>
            <p className="mb-0">使って制作</p>
            <p className="mb-0">スピーディに</p>
            <p>制作することが可能</p>
          </div>
        </BackgroundImage5>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex h-[37px] items-center relative shrink-0 w-full">
      <TableBackgroundImage5>
        <div aria-hidden="true" className="absolute border-[0px_2px_0px_0px] border-solid border-white inset-[0_-1px_0_0] pointer-events-none" />
        <Frame11BackgroundImageAndText text="SPのみ" />
      </TableBackgroundImage5>
      <TableBackgroundImage5>
        <div aria-hidden="true" className="absolute border-0 border-solid border-white inset-0 pointer-events-none" />
        <Frame11BackgroundImageAndText text="レスポンシブ" />
      </TableBackgroundImage5>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <div className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0" data-name="Table">
        <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_1px_1px_0px] border-solid inset-[0_-0.5px_-0.5px_0] pointer-events-none" />
        <BackgroundImageAndText1 text="50万円" />
      </div>
      <BackgroundImageAndText text="75万円" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <BackgroundImageAndText text="約2ヶ月〜" />
      <BackgroundImageAndText text="約2ヶ月半〜" />
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[20px] shrink-0 w-[320px]" data-name="プレミアム">
      <div aria-hidden="true" className="absolute border-[3px] border-[rgba(255,0,191,0.2)] border-solid inset-[-3px] pointer-events-none rounded-[23px]" />
      <div className="h-[83px] relative rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full" data-name="Table" style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 0, 191, 0.08) 0%, rgba(255, 0, 191, 0.08) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
        <div aria-hidden="true" className="absolute border-[0px_0px_2px] border-solid border-white inset-0 pointer-events-none rounded-tl-[20px] rounded-tr-[20px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <BackgroundImage2 additionalClassNames="w-full">
            <span className="text-[#ff00bf] text-[18px]">プレミアム</span>
            <span className="text-[14px]">プラン</span>
          </BackgroundImage2>
        </div>
      </div>
      <Frame2 />
      <Frame />
      <Frame1 />
      <TableBackgroundImage2 />
      <TableBackgroundImage3 />
      <TableBackgroundImage1 text="2名" text1="ディレクター1名、デザイナー1名" />
      <TableBackgroundImage1 text="有" text1="競合分析、他社LP分析、インサイト調査等" />
      <div className="bg-white h-[66px] relative shrink-0 w-full" data-name="Table">
        <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
        <Component1BackgroundImage text="基本画像コーディング" text1="一部テキストコーディング" />
      </div>
      <TableBackgroundImage4 />
      <div className="bg-white h-[100px] relative rounded-bl-[24px] rounded-br-[24px] shrink-0 w-full" data-name="Table">
        <Component1BackgroundImage text="商材ごとに適切な構成を考案" text1="柔軟な対応が可能" />
      </div>
    </div>
  );
}

function Lpo() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[20px] shrink-0 w-[176px]" data-name="LPO">
      <div aria-hidden="true" className="absolute border-[3px] border-[rgba(127,195,2,0.2)] border-solid inset-[-3px] pointer-events-none rounded-[23px]" />
      <div className="h-[83px] relative rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full" data-name="Table" style={{ backgroundImage: "linear-gradient(rgba(127, 195, 2, 0.1) 0%, rgba(127, 195, 2, 0) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
        <BackgroundImage1>
          <span className="text-[#7fc302] text-[18px]">LPO</span>
          <span className="text-[14px]">プラン</span>
        </BackgroundImage1>
      </div>
      <TableBackgroundImageAndText text="月額30万円" />
      <TableBackgroundImageAndText text="約1ヶ月〜" />
      <TableBackgroundImage2 />
      <TableBackgroundImage3 />
      <LpoTableBackgroundImage>
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[0px] text-center">
          <p className="mb-0 text-[14px]">2名</p>
          <p className="text-[10px]">ディレクター1名、デザイナー1名</p>
        </div>
      </LpoTableBackgroundImage>
      <BackgroundImage3>
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[0px] text-center">
          <p className="mb-0 text-[14px]">有</p>
          <p className="mb-0 text-[10px]">ヒートマップ分析、</p>
          <p className="text-[10px]">他社LP分析等</p>
        </div>
      </BackgroundImage3>
      <LpoTableBackgroundImage>
        <div className="basis-0 flex flex-col font-['Noto_Sans_JP:Regular',sans-serif] font-normal grow justify-center leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#111] text-[13px] text-center tracking-[-0.52px]">
          <p className="mb-0">基本画像コーディング</p>
          <p>一部テキストコーディング</p>
        </div>
      </LpoTableBackgroundImage>
      <TableBackgroundImage4 />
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
    </div>
  );
}

export default function Table() {
  return <Frame28 />;
}