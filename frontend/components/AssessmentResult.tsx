"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

import SidebarCollapsed from "@/components/SidebarCollapsed";
import Topbar from "@/components/Topbar";
import QuestionPanel from "@/components/QuestionPanel";

import type { AssessmentData } from "@/lib/types";

const AnswerSheetViewer = dynamic(
  () => import("@/components/AnswerSheetViewer"),
  {
    ssr: false,

    loading: () => (
      <div
        className="
          flex
          min-h-[400px]
          w-full
          items-center
          justify-center
          rounded-[16px]
          bg-[#3d3d3d]
          text-sm
          text-white
        "
      >
        Loading viewer...
      </div>
    ),
  }
);

interface Props {
  data: AssessmentData;
  answerSheetFile: File;
}

export default function AssessmentResult({
  data,
  answerSheetFile,
}: Props) {
  const initialQuestion = useMemo(() => {
    const firstAnswered =
      data.mappings.find(
        (mapping) =>
          mapping.answerId &&
          mapping.status !== "unanswered"
      );

    return (
      firstAnswered?.questionId ??
      data.questions[0]?.id ??
      null
    );
  }, [data.mappings, data.questions]);

  const [
    selectedQuestionId,
    setSelectedQuestionId,
  ] = useState<string | null>(
    initialQuestion
  );

  const [
    mobileTab,
    setMobileTab,
  ] = useState<
    "questions" | "answers"
  >("questions");

  const handleQuestionClick = (
    questionId: string
  ) => {
    setSelectedQuestionId(
      questionId
    );
  };

  const handleViewAnswer = (
  questionId: string
) => {
  setSelectedQuestionId(questionId);
  setMobileTab("answers");
}; 

  return (
    <div
      className="
        min-h-screen
        bg-[#e8e8e8]
        md:h-screen
        md:overflow-hidden
      "
    >
      <SidebarCollapsed />

      <div
        className="
          flex
          min-h-screen
          min-w-0
          flex-col
          md:ml-[78px]
          md:h-screen
          md:min-h-0
        "
      >
        <Topbar />

        {/* =========================
            MOBILE
        ========================== */}
        <div
          className="
            flex
            min-h-0
            flex-1
            flex-col
            bg-[#e8e8e8]
            md:hidden
          "
        >
          {/* Mobile tabs */}
          <div
            className="
              shrink-0
              bg-[#e8e8e8]
              px-3
              pb-3
              pt-3
            "
          >
            <div
              className="
                flex
                w-full
                rounded-full
                bg-white
                p-[4px]
                shadow-sm
              "
            >
              <button
                type="button"
                onClick={() =>
                  setMobileTab(
                    "questions"
                  )
                }
                className={`
                  flex-1
                  rounded-full
                  px-4
                  py-[13px]
                  text-[15px]
                  font-medium
                  transition-all
                  duration-200

                  ${
                    mobileTab ===
                    "questions"
                      ? `
                        bg-[#333333]
                        text-white
                        shadow-md
                      `
                      : `
                        bg-transparent
                        text-[#333333]
                      `
                  }
                `}
              >
                Questions
              </button>

              <button
                type="button"
                onClick={() =>
                  setMobileTab(
                    "answers"
                  )
                }
                className={`
                  flex-1
                  rounded-full
                  px-4
                  py-[13px]
                  text-[15px]
                  font-medium
                  transition-all
                  duration-200

                  ${
                    mobileTab ===
                    "answers"
                      ? `
                        bg-[#333333]
                        text-white
                        shadow-md
                      `
                      : `
                        bg-transparent
                        text-[#333333]
                      `
                  }
                `}
              >
                Answer Sheet
              </button>
            </div>
          </div>

          {/* Mobile content */}
          <div
            className="
              min-h-0
              flex-1
              overflow-y-auto
              px-3
              pb-4
            "
          >
            {mobileTab ===
            "questions" ? (
              <QuestionPanel
                data={data}
                selectedQuestionId={
                  selectedQuestionId
                }
                onSelectQuestion={
                  handleQuestionClick
                }
                onViewAnswer={handleViewAnswer}
                mobile
              />
            ) : (
              <AnswerSheetViewer
                data={data}
                file={answerSheetFile}
                selectedQuestionId={
                  selectedQuestionId
                }
                mobile
              />
            )}
          </div>
        </div>

        {/* =========================
            DESKTOP
        ========================== */}
        <div
          className="
            hidden
            min-h-0
            flex-1
            gap-2
            overflow-hidden
            bg-[#e8e8e8]
            p-2
            md:flex
          "
        >
          <QuestionPanel
            data={data}
            selectedQuestionId={
              selectedQuestionId
            }
            onSelectQuestion={
              handleQuestionClick
            }
          />

          <AnswerSheetViewer
            data={data}
            file={answerSheetFile}
            selectedQuestionId={
              selectedQuestionId
            }
          />
        </div>
      </div>
    </div>
  );
}