import {
  ArrowLeft,
  Bell,
  ChevronDown,
  FileText,
  HelpCircle,
  Menu,
  Sparkles,
} from "lucide-react";

export default function Topbar() {
  return (
    <>
      {/* =========================
          DESKTOP TOPBAR
      ========================== */}
      <header
        className="
          hidden
          h-[72px]
          shrink-0
          items-center
          justify-between
          border-b
          border-[#f1f1f1]
          bg-white
          px-[30px]
          md:flex
        "
      >
        {/* Left */}
        <div className="flex items-center gap-[16px]">
          <ArrowLeft
            size={25}
            strokeWidth={1.8}
            className="text-[#2d2d2d]"
          />

          <div
            className="
              flex
              items-center
              gap-[8px]
              text-[15px]
              font-[400]
              leading-[20px]
              text-[#999999]
            "
          >
            <FileText
              size={17}
              strokeWidth={1.7}
              className="text-[#999999]"
            />

            <span>Exams</span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-[21px]">
          {/* Help */}
          <button
            type="button"
            className="
              flex
              h-[36px]
              w-[36px]
              items-center
              justify-center
              rounded-full
              transition-colors
              hover:bg-[#f5f5f5]
            "
          >
            <HelpCircle
              size={24}
              strokeWidth={1.8}
              className="text-[#222]"
            />
          </button>

          {/* Notification */}
          <button
            type="button"
            className="
              relative
              flex
              h-[36px]
              w-[36px]
              items-center
              justify-center
              rounded-full
              transition-colors
              hover:bg-[#f5f5f5]
            "
          >
            <Bell
              size={24}
              strokeWidth={1.8}
              className="text-[#222]"
            />

            <span
              className="
                absolute
                right-[4px]
                top-[2px]
                h-[7px]
                w-[7px]
                rounded-full
                bg-[#ff5d36]
                ring-2
                ring-white
              "
            />
          </button>

          {/* AI / Sparkles */}
          <button
            type="button"
            className="
              flex
              h-[36px]
              w-[36px]
              items-center
              justify-center
              rounded-full
              transition-colors
              hover:bg-[#f5f5f5]
            "
          >
            <Sparkles
              size={23}
              strokeWidth={1.8}
              className="text-[#222]"
            />
          </button>

          {/* Profile */}
          <button
            type="button"
            className="
              flex
              items-center
              gap-[10px]
              rounded-full
              py-[3px]
              pl-[3px]
              pr-[5px]
              transition-colors
              hover:bg-[#f7f7f7]
            "
          >
            {/* Avatar */}
            <div
              className="
                flex
                h-[36px]
                w-[36px]
                shrink-0
                items-center
                justify-center
                overflow-hidden
                rounded-full
                bg-[#f0f0f0]
                text-[17px]
              "
            >
              👨🏻
            </div>

            {/* Name */}
            <span
              className="
                whitespace-nowrap
                text-[15px]
                font-[500]
                leading-[20px]
                tracking-[-0.15px]
                text-[#252525]
              "
            >
              Madhur Rastogi
            </span>

            <ChevronDown
              size={17}
              strokeWidth={1.8}
              className="text-[#333]"
            />
          </button>
        </div>
      </header>

      {/* =========================
          MOBILE TOPBAR
      ========================== */}
      <header
        className="
          flex
          h-[58px]
          shrink-0
          items-center
          justify-between
          border-b
          border-[#eeeeee]
          bg-white
          px-[16px]
          md:hidden
        "
      >
        {/* Left */}
        <div className="flex items-center gap-[10px]">
          <ArrowLeft
            size={21}
            strokeWidth={1.8}
          />

          <span
            className="
              text-[16px]
              font-[700]
              tracking-[-0.3px]
              text-[#252525]
            "
          >
            VedaAI
          </span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-[15px]">
          <div className="relative">
            <Bell
              size={20}
              strokeWidth={1.8}
            />

            <span
              className="
                absolute
                -right-[2px]
                -top-[3px]
                h-[6px]
                w-[6px]
                rounded-full
                bg-[#ff5d36]
                ring-1
                ring-white
              "
            />
          </div>

          <div
            className="
              flex
              h-[30px]
              w-[30px]
              items-center
              justify-center
              rounded-full
              bg-[#f0f0f0]
              text-[15px]
            "
          >
            👨🏻
          </div>

          <Menu
            size={21}
            strokeWidth={1.8}
          />
        </div>
      </header>
    </>
  );
}