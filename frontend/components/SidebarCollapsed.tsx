"use client";

import {
  BookOpen,
  ChevronRight,
  FileText,
  Grid2X2,
  Library,
  Sparkles,
  Users,
} from "lucide-react";

export default function SidebarCollapsed() {
  return (
    <aside
      className="
        fixed
        left-0
        top-0
        z-50
        hidden
        h-screen
        w-[70px]
        flex-col
        items-center
        rounded-r-[14px]
        bg-white
        py-[14px]
        shadow-[7px_0_25px_rgba(0,0,0,0.10)]
        md:flex
      "
    >
      <div
        className="
          flex h-[40px]
          w-[40px]
          items-center justify-center
          rounded-[8px]
          bg-[#2c2c2c]
          text-[22px]
          font-[800]
          text-white
        "
      >
        V
      </div>

      <button
        type="button"
        className="
          mt-[45px]
          flex h-[45px]
          w-[45px]
          items-center justify-center
          rounded-full
          border-[3px]
          border-[#ff744f]
          bg-[#333]
          text-white
        "
      >
        <Sparkles size={17} />
      </button>

      <nav
        className="
          mt-[45px]
          flex flex-col
          items-center gap-[7px]
        "
      >
        <SidebarButton
          icon={<Grid2X2 size={17} />}
          label="Home"
          active
        />

        <SidebarButton
          icon={<Users size={17} />}
          label="My Classroom"
        />

        <SidebarButton
          icon={<FileText size={17} />}
          label="Assignments"
        />

        <SidebarButton
          icon={<BookOpen size={17} />}
          label="Exams"
        />

        <SidebarButton
          icon={<Library size={17} />}
          label="My Library"
        />
      </nav>

      <div
        className="
          mt-auto
          flex flex-col
          items-center
          gap-[14px]
        "
      >
        <div
          className="
            flex h-[42px]
            w-[42px]
            items-center justify-center
            rounded-[10px]
            bg-[#f3f3f3]
            text-[20px]
          "
        >
          🏫
        </div>

        <button
          type="button"
          className="
            flex h-[28px]
            w-[40px]
            items-center justify-center
          "
        >
          <ChevronRight size={18} />

          <ChevronRight
            size={18}
            className="-ml-[12px]"
          />
        </button>
      </div>
    </aside>
  );
}

function SidebarButton({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      title={label}
      className={`
        flex h-[38px]
        w-[38px]
        items-center justify-center
        rounded-[8px]

        ${
          active
            ? "bg-[#eeeeee] text-[#252525]"
            : "text-[#777] hover:bg-[#f4f4f4]"
        }
      `}
    >
      {icon}
    </button>
  );
}