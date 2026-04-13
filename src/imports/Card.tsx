import svgPaths from "./svg-2pqdf6c20m";
import imgInfo from "figma:asset/7bad3501f8d068a76c0ab1910853068874252c96.png";

function InfoTag() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-start min-h-px min-w-px relative" data-name="Info tag">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-center justify-center overflow-clip p-[2px] relative rounded-[4px] shrink-0" data-name="Button Icon">
        <div className="relative shrink-0 size-[16px]" data-name="report-octagon">
          <div className="absolute inset-[6.25%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
              <g id="Vector">
                <path clipRule="evenodd" d={svgPaths.p2202aa00} fill="var(--fill-0, #9F9FA9)" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p229f3c00} fill="var(--fill-0, #9F9FA9)" fillRule="evenodd" />
                <path d={svgPaths.p191717b1} fill="var(--fill-0, #9F9FA9)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9f9fa9] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Report</p>
      </div>
    </div>
  );
}

function ActionButtons() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Action buttons">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
        <p className="leading-[20px]">Open</p>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-center justify-center overflow-clip p-[2px] relative rounded-[4px] shrink-0" data-name="Button Icon">
        <div className="relative shrink-0 size-[16px]" data-name="arrow-up-right">
          <div className="absolute inset-[18.75%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
              <path d={svgPaths.p36760e00} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-start justify-end min-h-px min-w-px relative w-full" data-name="Header">
      <InfoTag />
      <ActionButtons />
    </div>
  );
}

function Info1() {
  return (
    <div className="absolute backdrop-blur-[5px] bg-[rgba(9,9,11,0.8)] content-stretch flex flex-col gap-[4px] h-[184px] items-end justify-end left-0 p-[14px] top-0 w-[352px]" data-name="Info">
      <Header />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[14px] text-white w-full">
        <p className="leading-[1.6]">Smoo.link is a robust link management tool that simplifies link creation presence.</p>
      </div>
    </div>
  );
}

function Info() {
  return (
    <div className="h-[184px] overflow-clip relative shrink-0 w-full" data-name="Info">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgInfo} />
      <Info1 />
    </div>
  );
}

function Summary() {
  return (
    <div className="relative shrink-0 w-full" data-name="Summary">
      <div aria-hidden="true" className="absolute border-[#e4e4e7] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[12px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#09090b] text-[16px] text-ellipsis whitespace-nowrap">
            <p className="leading-[20px] overflow-hidden text-ellipsis">Refero</p>
          </div>
          <div className="bg-[#f1fcf1] h-[20px] relative rounded-[999px] shrink-0" data-name="Badge">
            <div className="content-stretch flex h-full items-center justify-center overflow-clip px-[7px] py-px relative rounded-[inherit]">
              <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#32b332] text-[12px] text-center whitespace-nowrap">Free</p>
            </div>
            <div aria-hidden="true" className="absolute border border-[#c2f1c1] border-solid inset-0 pointer-events-none rounded-[999px]" />
          </div>
          <div className="bg-[#f4f4f5] h-[20px] relative rounded-[999px] shrink-0" data-name="Badge">
            <div className="content-stretch flex h-full items-center justify-center overflow-clip px-[7px] py-px relative rounded-[inherit]">
              <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#52525c] text-[12px] text-center whitespace-nowrap">Design</p>
            </div>
            <div aria-hidden="true" className="absolute border border-[#e4e4e7] border-solid inset-0 pointer-events-none rounded-[999px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Card() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.08),0px_4px_8px_0px_rgba(0,0,0,0.08)] size-full" data-name="Card">
      <Info />
      <Summary />
    </div>
  );
}