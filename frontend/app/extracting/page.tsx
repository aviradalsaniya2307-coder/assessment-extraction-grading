"use client";

import {
  useEffect,
  useRef,
} from "react";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import LoadingScreen from "@/components/LoadingScreen";

import { processAssessment } from "@/lib/api";

import { useAssessment } from "@/context/AssessmentContext";

export default function ExtractingPage() {
  const router = useRouter();

  const {
    questionPaper,
    answerSheet,
    setResult,
  } = useAssessment();

  // Prevent duplicate API calls in React Strict Mode
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) {
      return;
    }

    startedRef.current = true;

    if (
      !questionPaper ||
      !answerSheet
    ) {
      router.replace("/");
      return;
    }

    const process = async () => {
      try {
        const response =
          await processAssessment(
            questionPaper,
            answerSheet
          );

        setResult(
          response.data
        );

        router.replace(
          "/assessment"
        );
      } catch (error) {
        console.error(
          "Assessment processing failed:",
          error
        );

        const message =
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.";

        toast.error(message);

        router.replace("/");
      }
    };

    process();
  }, [
    questionPaper,
    answerSheet,
    router,
    setResult,
  ]);

  return (
    <div className="min-h-screen bg-[#efefef]">
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <LoadingScreen />
        </div>
      </div>
    </div>
  );
}