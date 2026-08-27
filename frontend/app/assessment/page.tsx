"use client";

import {
  useEffect,
} from "react";

import {
  useRouter,
} from "next/navigation";

import AssessmentResult from "@/components/AssessmentResult";

import {
  useAssessment,
} from "@/context/AssessmentContext";

export default function AssessmentPage() {
  const router =
    useRouter();

  const {
    result,
    answerSheet,
  } = useAssessment();

  useEffect(() => {
    if (
      !result ||
      !answerSheet
    ) {
      router.replace("/");
    }
  }, [
    result,
    answerSheet,
    router,
  ]);

  if (
    !result ||
    !answerSheet
  ) {
    return null;
  }

  return (
    <AssessmentResult
      data={result}
      answerSheetFile={
        answerSheet
      }
    />
  );
}