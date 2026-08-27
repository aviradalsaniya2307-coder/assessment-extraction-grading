import {
  BookOpen,
  FileText,
  Grid2X2,
  Library,
  PanelLeftClose,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";

export default function SidebarFull() {
  return (
    <aside
      className="
        hidden
        h-screen
        w-[275px]
        shrink-0
        flex-col
        rounded-r-[15px]
        bg-white
        px-[27px]
        pb-[25px]
        pt-[26px]
        shadow-[8px_0_30px_rgba(0,0,0,0.055)]
        md:flex
      "
    >
      {/* Logo */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[11px]">
          <div
            className="
              flex h-[43px] w-[43px]
              items-center justify-center
              rounded-[9px]
              bg-[#292929]
            "
          >
            <span className="text-[26px] font-[800] text-white">
              V
            </span>
          </div>

          <span
            className="
              text-[24px]
              font-[700]
              tracking-[-1px]
              text-[#262626]
            "
          >
            VedaAI
          </span>
        </div>

        <PanelLeftClose
          size={19}
          strokeWidth={1.8}
          className="text-[#777]"
        />
      </div>

      {/* AI Teacher Toolkit */}
      <button
        type="button"
        className="
          mt-[62px]
          flex h-[48px]
          w-full
          items-center
          justify-center
          gap-[10px]
          rounded-full
          border-[3px]
          border-[#ff744f]
          bg-[#303030]
          text-[16px]
          font-[500]
          leading-none
          text-white
          shadow-[0_6px_15px_rgba(0,0,0,0.10)]
        "
      >
        <Sparkles
          size={19}
          strokeWidth={1.8}
        />

        <span className="whitespace-nowrap">
          AI Teacher&apos;s Toolkit
        </span>
      </button>

      {/* Navigation */}
      <nav className="mt-[52px] space-y-[8px]">
        <NavItem
          icon={
            <Grid2X2
              size={20}
              strokeWidth={1.7}
            />
          }
          label="Home"
        />

        <NavItem
          icon={
            <Users
              size={20}
              strokeWidth={1.7}
            />
          }
          label="My Classroom"
        />

        <NavItem
          icon={
            <FileText
              size={20}
              strokeWidth={1.7}
            />
          }
          label="Assignments"
        />

        <NavItem
          icon={
            <BookOpen
              size={20}
              strokeWidth={1.7}
            />
          }
          label="Exams"
          active
        />

        <NavItem
          icon={
            <Library
              size={20}
              strokeWidth={1.7}
            />
          }
          label="My Library"
        />
      </nav>

      {/* Bottom */}
      <div className="mt-auto">
        <NavItem
          icon={
            <Settings
              size={20}
              strokeWidth={1.7}
            />
          }
          label="Settings"
        />

        {/* School Card */}
        <div
          className="
            mt-[14px]
            flex
            items-center
            gap-[12px]
            rounded-[14px]
            bg-[#f0f0f0]
            px-[13px]
            py-[14px]
          "
        >
          <div
            className="
              flex h-[45px] w-[45px]
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-white
              text-[21px]
            "
          >
            🏫
          </div>

          <div className="min-w-0">
            <p
              className="
                whitespace-nowrap
                text-[14px]
                font-[600]
                leading-[19px]
                text-[#252525]
              "
            >
              Delhi Public School
            </p>

            <p
              className="
                mt-[3px]
                whitespace-nowrap
                text-[12px]
                leading-[16px]
                text-[#777]
              "
            >
              Bokaro Steel City
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function NavItem({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`
        flex
        h-[46px]
        w-full
        cursor-pointer
        items-center
        gap-[14px]
        rounded-[9px]
        px-[14px]
        text-[16px]
        leading-[22px]
        transition-colors
        duration-150

        ${
          active
            ? "bg-[#eeeeee] font-[500] text-[#252525]"
            : "font-[400] text-[#777777] hover:bg-[#f6f6f6] hover:text-[#444]"
        }
      `}
    >
      <span className="flex shrink-0 items-center justify-center">
        {icon}
      </span>

      <span className="whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}