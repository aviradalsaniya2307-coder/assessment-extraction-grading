"use client";

import type { GradingResult } from "@/lib/types";

interface Props {
  grading: GradingResult | null;
}

export default function AssessmentSummary({
  grading,
}: Props) {
  if (!grading) {
    return null;
  }

  const { summary } = grading;

  return (
    <section
      className="
        rounded-[14px]
        bg-white
        px-[18px]
        py-[16px]
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="
              text-[17px]
              font-semibold
              leading-[22px]
              text-[#292929]
            "
          >
            Assessment Summary
          </h2>

          <p
            className="
              mt-[3px]
              text-[12px]
              leading-[16px]
              text-[#999]
            "
          >
            Overall performance
          </p>
        </div>

        {summary.percentage !== null && (
          <div
            className="
              rounded-full
              bg-[#fff0ea]
              px-[12px]
              py-[6px]
              text-[13px]
              font-semibold
              text-[#ff5b38]
            "
          >
            {summary.percentage}%
          </div>
        )}
      </div>

      {/* Metrics */}
      <div
        className="
          mt-[14px]
          grid
          grid-cols-2
          gap-[9px]
          lg:grid-cols-4
        "
      >
        <Metric
          label="Score"
          value={`${summary.totalAwarded} / ${summary.totalPossible}`}
        />

        <Metric
          label="Percentage"
          value={
            summary.percentage !== null
              ? `${summary.percentage}%`
              : "—"
          }
        />

        <Metric
          label="Answered"
          value={String(summary.answeredCount)}
          type="success"
        />

        <Metric
          label="Unanswered"
          value={String(summary.unansweredCount)}
          type="danger"
        />
      </div>

      {/* Feedback */}
      {summary.overallFeedback && (
        <div
          className="
            mt-[12px]
            rounded-[11px]
            bg-[#f5f5f5]
            px-[15px]
            py-[13px]
          "
        >
          <p
            className="
              text-[13px]
              font-semibold
              leading-[18px]
              text-[#333]
            "
          >
            Overall Feedback
          </p>

          <p
            className="
              mt-[7px]
              text-[12px]
              leading-[19px]
              text-[#5f5f5f]
            "
          >
            {summary.overallFeedback}
          </p>
        </div>
      )}
    </section>
  );
}

function Metric({
  label,
  value,
  type = "default",
}: {
  label: string;
  value: string;
  type?: "default" | "success" | "danger";
}) {
  const color =
    type === "success"
      ? "text-[#2eaf35]"
      : type === "danger"
        ? "text-[#ff5b38]"
        : "text-[#292929]";

  return (
    <div
      className="
        rounded-[10px]
        bg-[#f5f5f5]
        px-[13px]
        py-[12px]
      "
    >
      <p
        className={`
          text-[18px]
          font-bold
          leading-[22px]
          ${color}
        `}
      >
        {value}
      </p>

      <p
        className="
          mt-[5px]
          text-[11px]
          leading-[15px]
          text-[#999]
        "
      >
        {label}
      </p>
    </div>
  );
}