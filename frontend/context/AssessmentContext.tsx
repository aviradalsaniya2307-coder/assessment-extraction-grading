"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

import type {
  AssessmentData,
} from "@/lib/types";

interface AssessmentContextType {
  questionPaper: File | null;

  answerSheet: File | null;

  result: AssessmentData | null;

  setQuestionPaper:
    React.Dispatch<
      React.SetStateAction<
        File | null
      >
    >;

  setAnswerSheet:
    React.Dispatch<
      React.SetStateAction<
        File | null
      >
    >;

  setResult:
    React.Dispatch<
      React.SetStateAction<
        AssessmentData | null
      >
    >;

  resetAssessment: () => void;
}

const AssessmentContext =
  createContext<
    AssessmentContextType | undefined
  >(undefined);

export function AssessmentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [
    questionPaper,
    setQuestionPaper,
  ] = useState<File | null>(
    null
  );

  const [
    answerSheet,
    setAnswerSheet,
  ] = useState<File | null>(
    null
  );

  const [
    result,
    setResult,
  ] =
    useState<AssessmentData | null>(
      null
    );

  const resetAssessment = () => {
    setQuestionPaper(null);
    setAnswerSheet(null);
    setResult(null);
  };

  return (
    <AssessmentContext.Provider
      value={{
        questionPaper,
        answerSheet,
        result,

        setQuestionPaper,
        setAnswerSheet,
        setResult,

        resetAssessment,
      }}
    >
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context =
    useContext(
      AssessmentContext
    );

  if (!context) {
    throw new Error(
      "useAssessment must be used inside AssessmentProvider"
    );
  }

  return context;
}