"use client";

import dynamic from "next/dynamic";

import {
  useMemo,
  useState,
} from "react";

import SidebarCollapsed from "@/components/SidebarCollapsed";
import Topbar from "@/components/Topbar";
import QuestionPanel from "@/components/QuestionPanel";

import type {
  AssessmentData,
} from "@/lib/types";

const AnswerSheetViewer =
  dynamic(
    () =>
      import(
        "@/components/AnswerSheetViewer"
      ),
    {
      ssr: false,

      loading: () => (
        <div
          className="
            flex flex-1
            items-center
            justify-center
            rounded-[12px]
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
  const initialQuestion =
    useMemo(() => {
      const firstAnswered =
        data.mappings.find(
          (mapping) =>
            mapping.answerId &&
            mapping.status !==
            "unanswered"
        );

      return (
        firstAnswered?.questionId ??
        data.questions[0]?.id ??
        null
      );
    }, [
      data.mappings,
      data.questions,
    ]);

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

    setMobileTab(
      "answers"
    );
  };

  return (
    <div className="h-screen overflow-hidden bg-[#e8e8e8]">
      <SidebarCollapsed  />

      <div
        className="
        flex
        h-screen
        min-w-0
        flex-col

        md:ml-[78px]
      "
      >
        <Topbar />

        <div
          className="
          hidden
          min-h-0
          flex-1
          gap-[8px]
          overflow-hidden
          bg-[#e8e8e8]
          p-[8px]
          md:flex
        "
        >
          <QuestionPanel
            data={data}
            selectedQuestionId={selectedQuestionId}
            onSelectQuestion={handleQuestionClick}
          />

          <AnswerSheetViewer
            data={data}
            file={answerSheetFile}
            selectedQuestionId={selectedQuestionId}
          />
        </div>

        <div
          className="
          flex
          min-h-0
          flex-1
          flex-col
          md:hidden
        "
        >
        </div>
      </div>
    </div>
  );
}