"use client";

export default function LoadingScreen() {
  return (
    <main
      className="
        flex min-h-0 flex-1
        items-center justify-center
        bg-white
      "
    >
      <div className="text-center">
        <ProcessingSparkles />

        <h2
          className="
            mt-[18px]
            text-[28px]
            font-[700]
            tracking-[-1px]
            text-[#323232]
          "
        >
          Extracting...
        </h2>

        <p
          className="
            mt-[6px]
            text-[17px]
            font-[400]
            text-[#888]
          "
        >
          This may take a while
        </p>

        <div
          className="
            mx-auto mt-[18px]
            flex items-center
            justify-center
            gap-[6px]
          "
        >
          <span className="processing-dot processing-dot-1" />
          <span className="processing-dot processing-dot-2" />
          <span className="processing-dot processing-dot-3" />
        </div>
      </div>
    </main>
  );
}

function ProcessingSparkles() {
  return (
    <div
      className="
        relative
        mx-auto
        h-[110px]
        w-[125px]
      "
    >
      {/* Main sparkle */}
      <div
        className="
          processing-main-sparkle
          absolute
          left-[43px]
          top-[0px]
          h-[72px]
          w-[72px]
        "
      />

      {/* Bottom-left sparkle */}
      <div
        className="
          processing-small-sparkle
          absolute
          bottom-[4px]
          left-[22px]
          h-[48px]
          w-[48px]
        "
      />

      {/* Right tiny sparkle */}
      <div
        className="
          processing-tiny-sparkle
          absolute
          bottom-[18px]
          right-[5px]
          h-[27px]
          w-[27px]
        "
      />

      {/* Orange dot */}
      <div
        className="
          processing-orbit-dot
          absolute
          left-[10px]
          top-[47px]
          h-[13px]
          w-[13px]
          rounded-full
          bg-[#ff876a]
        "
      />
    </div>
  );
}