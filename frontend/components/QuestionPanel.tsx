"use client";

import {
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { useState } from "react";

import type {
  AssessmentData,
  Question,
} from "@/lib/types";

import AssessmentSummary from "@/components/AssessmentSummary";

interface Props {
  data: AssessmentData;

  selectedQuestionId: string | null;

  onSelectQuestion: (
    id: string
  ) => void;

  mobile?: boolean;
}

export default function QuestionPanel({
  data,
  selectedQuestionId,
  onSelectQuestion,
  mobile = false,
}: Props) {
  const [expandedId, setExpandedId] =
    useState<string | null>(
      selectedQuestionId
    );

  const [expandAll, setExpandAll] =
    useState(false);

  return (
    <section
      className={`
        flex min-h-0
        flex-col
        rounded-[16px]
        bg-[#f5f5f5]

        ${
          mobile
            ? "h-full w-full"
            : "w-[48%] min-w-[410px]"
        }
      `}
    >
      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          px-[14px]
          pb-[18px]
          pt-[14px]
        "
      >
        {data.grading && (
          <div className="mb-[18px]">
            <AssessmentSummary
              grading={data.grading}
            />
          </div>
        )}

        <div
          className="
            flex items-center
            justify-between
            px-[4px]
            pb-[14px]
          "
        >
          <h2
            className="
              text-[16px]
              font-semibold
              leading-[22px]
              text-[#262626]
            "
          >
            Extracted Questions
            <span className="font-normal">
              {" "}
              (from question paper)
            </span>
          </h2>

          {!mobile && (
            <button
              type="button"
              onClick={() =>
                setExpandAll(
                  (prev) => !prev
                )
              }
              className="
                rounded-full
                bg-white
                px-[18px]
                py-[11px]
                text-[14px]
                font-medium
                text-[#222]
                transition
                hover:bg-[#fafafa]
              "
            >
              {expandAll
                ? "Collapse All"
                : "Expand All"}
            </button>
          )}
        </div>

        <div className="space-y-[16px]">
          {data.questions.map(
            (question) => {
              const mapping =
                data.mappings.find(
                  (item) =>
                    item.questionId ===
                    question.id
                );

              const grade =
                data.grading?.grades.find(
                  (item) =>
                    item.questionId ===
                    question.id
                );

              const expanded =
                expandAll ||
                expandedId ===
                  question.id;

              const selected =
                selectedQuestionId ===
                question.id;

              return (
                <QuestionItem
                  key={question.id}
                  question={question}
                  status={
                    mapping?.status ??
                    "unanswered"
                  }
                  awardedMarks={
                    grade?.awardedMarks ??
                    null
                  }
                  maxMarks={
                    grade?.maxMarks ??
                    question.marks ??
                    null
                  }
                  feedback={
                    grade?.feedback ??
                    null
                  }
                  selected={selected}
                  expanded={expanded}
                  onClick={() => {
                    onSelectQuestion(
                      question.id
                    );

                    if (expandAll) {
                      setExpandAll(false);
                      setExpandedId(
                        question.id
                      );

                      return;
                    }

                    setExpandedId(
                      expanded
                        ? null
                        : question.id
                    );
                  }}
                />
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}

function QuestionItem({
  question,
  status,
  awardedMarks,
  maxMarks,
  feedback,
  selected,
  expanded,
  onClick,
}: {
  question: Question;

  status:
    | "answered"
    | "unanswered"
    | "uncertain";

  awardedMarks: number | null;
  maxMarks: number | null;

  feedback: string | null;

  selected: boolean;
  expanded: boolean;

  onClick: () => void;
}) {
  const markText =
    awardedMarks !== null &&
    maxMarks !== null
      ? `${awardedMarks} / ${maxMarks}`
      : status === "unanswered"
        ? "0 / ?"
        : "—";

  const markColor =
    status === "unanswered"
      ? "bg-[#fff0ea] text-[#ff5834]"
      : awardedMarks !== null &&
          maxMarks !== null &&
          awardedMarks < maxMarks
        ? "bg-[#fff5df] text-[#e98b1e]"
        : "bg-[#e6f8e4] text-[#33a933]";

  return (
    <div
      className={`
        overflow-hidden
        rounded-[16px]
        bg-white
        transition-all
        duration-200

        ${
          selected
            ? "ring-2 ring-[#ff663f]"
            : ""
        }
      `}
    >
      <button
        type="button"
        onClick={onClick}
        className="
          flex w-full
          items-start
          gap-[16px]
          px-[16px]
          py-[17px]
          text-left
        "
      >
        <div
          className={`
            flex
            h-[36px]
            min-w-[36px]
            shrink-0
            items-center
            justify-center
            rounded-full
            px-[5px]
            text-[14px]
            font-bold
            text-white

            ${
              selected
                ? "bg-[#ff653e]"
                : "bg-[#595959]"
            }
          `}
        >
          {question.number}
        </div>

        <div
          className="
            flex
            min-h-[36px]
            min-w-0
            flex-1
            items-center
          "
        >
          <p
            className="
              text-[16px]
              font-normal
              leading-[23px]
              text-[#303030]
            "
          >
            {question.text}
          </p>
        </div>

        <div
          className={`
            mt-[3px]
            shrink-0
            rounded-full
            px-[13px]
            py-[6px]
            text-[14px]
            font-semibold
            leading-[18px]
            ${markColor}
          `}
        >
          {markText}
        </div>

        <span
          className="
            mt-[8px]
            shrink-0
            text-[#555]
          "
        >
          {expanded ? (
            <ChevronUp
              size={18}
            />
          ) : (
            <ChevronDown
              size={18}
            />
          )}
        </span>
      </button>

      {expanded && feedback && (
        <div
          className="
            mx-[16px]
            mb-[16px]
            rounded-[14px]
            bg-[#f5f5f5]
            px-[24px]
            py-[19px]
          "
        >
          <p
            className="
              text-[15px]
              font-semibold
              text-[#333]
            "
          >
            AI Feedback
          </p>

          <p
            className="
              mt-[12px]
              text-[14px]
              leading-[21px]
              text-[#444]
            "
          >
            {feedback}
          </p>
        </div>
      )}
    </div>
  );
}