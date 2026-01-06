import clsx from "clsx";
import planImage from "figma:asset/31293bf72cdc8662138bde9e699f96a8add1d50a.png";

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

type BackgroundImage5Props = {
  additionalClassNames?: string;
};

function BackgroundImage5({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage5Props>) {
  return (
    <div className={clsx("bg-white relative shrink-0 w-full", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-[0_0_-0.5px_0] pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">{children}</div>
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

function Table26() {
  return (
    <div className="basis-0 grow h-[612px] min-h-px min-w-px overflow-x-auto overflow-y-clip relative shrink-0" data-name="Table">
      <div className="min-w-[696px] w-[696px] h-full relative">
        <div className="absolute left-0 top-[calc(50%+1.99px)] translate-y-[-50%]">
          <img src={planImage} alt="プラン比較表" className="h-[609px] w-[696px] min-w-[696px]" />
        </div>
      </div>
    </div>
  );
}

export default function Frame3() {
  return (
    <div className="content-stretch flex gap-[8px] items-end relative size-full">
      <Component />
      <Table26 />
    </div>
  );
}