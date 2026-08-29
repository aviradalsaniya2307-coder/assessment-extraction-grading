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

   onViewAnswer?: (
    id: string
  ) => void;

  mobile?: boolean;
}

export default function QuestionPanel({
  data,
  selectedQuestionId,
  onSelectQuestion,
  onViewAnswer,
  mobile = false,
}: Props) {
  const [
    expandedId,
    setExpandedId,
  ] = useState<string | null>(
    selectedQuestionId
  );

  const [
    expandAll,
    setExpandAll,
  ] = useState(false);

  return (
    <section
      className={`
        flex
        min-h-0
        flex-col
        rounded-[16px]
        bg-[#f5f5f5]

        ${
          mobile
            ? "w-full"
            : "w-[48%] min-w-[410px]"
        }
      `}
    >
      <div
        className={`
          min-h-0
          flex-1

          ${
            mobile
              ? "overflow-visible"
              : "overflow-y-auto"
          }

          px-[14px]
          pb-[18px]
          pt-[14px]
        `}
      >
        {/* Assessment Summary */}
        {data.grading && (
          <div className="mb-[18px]">
            <AssessmentSummary
              grading={data.grading}
            />
          </div>
        )}

        {/* Heading */}
        <div
          className="
            flex
            items-center
            justify-between
            gap-3
            px-[4px]
            pb-[14px]
          "
        >
          <h2
            className="
              min-w-0
              text-[15px]
              font-semibold
              leading-[22px]
              text-[#262626]
              md:text-[16px]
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
                shrink-0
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

        {/* Questions */}
        <div className="space-y-[14px] md:space-y-[16px]">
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
                  mobile={mobile}
                  onViewAnswer={
    onViewAnswer
      ? () =>
          onViewAnswer(
            question.id
          )
      : undefined
  }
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
  mobile,
  onClick,
  onViewAnswer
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
  mobile: boolean;

  onClick: () => void;
  onViewAnswer?: () => void;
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
          selected && !mobile
            ? "ring-2 ring-[#ff663f]"
            : ""
        }
      `}
    >
      <button
        type="button"
        onClick={onClick}
        className="
          w-full
          px-[16px]
          py-[16px]
          text-left
          md:px-[16px]
          md:py-[17px]
        "
      >
        {/* Top row */}
        <div
          className="
            flex
            items-start
            justify-between
            gap-3
          "
        >
          {/* Question number */}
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
                selected && !mobile
                  ? "bg-[#ff653e]"
                  : "bg-[#595959]"
              }
            `}
          >
            {question.number}
          </div>

          {/* Marks + chevron */}
          <div
            className="
              ml-auto
              flex
              shrink-0
              items-center
              gap-2
            "
          >
            <div
              className={`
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
                flex
                h-[36px]
                w-[36px]
                shrink-0
                items-center
                justify-center
                rounded-[9px]
                bg-[#f7f7f7]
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
          </div>
        </div>

        {/* Question text */}
        <div
          className="
            mt-[16px]
            min-w-0
          "
        >
          <p
            className="
              break-words
              text-[15px]
              font-normal
              leading-[22px]
              text-[#303030]
              md:text-[16px]
              md:leading-[23px]
            "
          >
            {question.text}
          </p>
        </div>
      </button>

      {/* AI Feedback */}
      {/* AI Feedback */}
{expanded && feedback && (
  <div
    className="
      mx-[14px]
      mb-[14px]
      rounded-[14px]
      bg-[#f5f5f5]
      px-[18px]
      py-[17px]
      md:mx-[16px]
      md:mb-[16px]
      md:px-[24px]
      md:py-[19px]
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

    {/* Mobile only - View Answer */}
    {mobile &&
      status !== "unanswered" &&
      onViewAnswer && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onViewAnswer();
          }}
          className="
            mt-[14px]
            rounded-full
            bg-[#333333]
            px-[18px]
            py-[10px]
            text-[13px]
            font-semibold
            text-white
            transition
            hover:bg-[#222222]
          "
        >
          View Answer
        </button>
      )}
  </div>
)}

      
    </div>
  );
}