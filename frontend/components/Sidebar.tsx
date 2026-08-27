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

export default function Sidebar() {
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
      {/* VedaAI Logo */}
      <div
        className="
          flex
          h-[40px]
          w-[40px]
          shrink-0
          items-center
          justify-center
          rounded-[8px]
          bg-[#2c2c2c]
        "
      >
        <span
          className="
            text-[22px]
            font-[800]
            leading-none
            text-white
          "
        >
          V
        </span>
      </div>

      {/* AI Teacher Toolkit */}
      <button
        type="button"
        title="AI Teacher's Toolkit"
        className="
          mt-[45px]
          flex
          h-[45px]
          w-[45px]
          shrink-0
          items-center
          justify-center
          rounded-full
          border-[3px]
          border-[#ff744f]
          bg-[#333333]
          text-white
          shadow-[0_4px_10px_rgba(0,0,0,0.16)]
        "
      >
        <Sparkles
          size={17}
          strokeWidth={2}
        />
      </button>

      {/* Navigation */}
      <nav
        className="
          mt-[45px]
          flex
          flex-col
          items-center
          gap-[7px]
        "
      >
        <SidebarButton
          label="Home"
          icon={
            <Grid2X2
              size={17}
              strokeWidth={1.8}
            />
          }
          active
        />

        <SidebarButton
          label="My Classroom"
          icon={
            <Users
              size={17}
              strokeWidth={1.7}
            />
          }
        />

        <SidebarButton
          label="Assignments"
          icon={
            <FileText
              size={17}
              strokeWidth={1.7}
            />
          }
        />

        <SidebarButton
          label="Exams"
          icon={
            <BookOpen
              size={17}
              strokeWidth={1.7}
            />
          }
        />

        <SidebarButton
          label="My Library"
          icon={
            <Library
              size={17}
              strokeWidth={1.7}
            />
          }
        />
      </nav>

      {/* Bottom section */}
      <div
        className="
          mt-auto
          flex
          flex-col
          items-center
          gap-[14px]
        "
      >
        {/* School logo */}
        <div
          title="Delhi Public School"
          className="
            flex
            h-[42px]
            w-[42px]
            items-center
            justify-center
            rounded-[10px]
            bg-[#f3f3f3]
          "
        >
          {/* Replace with your actual
              school logo later */}
          <span className="text-[20px]">
            🏫
          </span>
        </div>

        {/* Collapse arrow */}
        <button
          type="button"
          title="Expand sidebar"
          className="
            flex
            h-[28px]
            w-[40px]
            items-center
            justify-center
            rounded-[7px]
            text-[#222]
            transition
            hover:bg-[#f2f2f2]
          "
        >
          <ChevronRight
            size={19}
            strokeWidth={2}
          />

          <ChevronRight
            size={19}
            strokeWidth={2}
            className="-ml-[13px]"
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
      aria-label={label}
      className={`
        flex
        h-[38px]
        w-[38px]
        items-center
        justify-center
        rounded-[8px]
        transition-colors

        ${
          active
            ? "bg-[#eeeeee] text-[#252525]"
            : "text-[#777777] hover:bg-[#f4f4f4] hover:text-[#333333]"
        }
      `}
    >
      {icon}
    </button>
  );
}