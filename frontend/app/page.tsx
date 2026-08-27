"use client";

import {
  useRef,
  useState,
} from "react";

import {
  ArrowRight,
} from "lucide-react";

import {
  useRouter,
} from "next/navigation";

import SidebarFull from "@/components/SidebarFull";
import Topbar from "@/components/Topbar";
import TeacherAvatar from "@/components/TeacherAvatar";
import UploadCard from "@/components/UploadCard";

import {
  useAssessment,
} from "@/context/AssessmentContext";

const MAX_FILE_SIZE =
  10 * 1024 * 1024;

const ALLOWED_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
];

export default function HomePage() {
  const router = useRouter();

  const {
    questionPaper,
    answerSheet,
    setQuestionPaper,
    setAnswerSheet,
  } = useAssessment();

  const [error, setError] =
    useState<string | null>(null);

  const questionRef =
    useRef<HTMLInputElement>(null);

  const answerRef =
    useRef<HTMLInputElement>(null);

  const bothUploaded =
    Boolean(
      questionPaper &&
      answerSheet
    );

  const validateFile = (
    file: File
  ) => {
    if (
      !ALLOWED_TYPES.includes(
        file.type
      )
    ) {
      return "Please upload a PDF, PNG, JPG, JPEG or WEBP file.";
    }

    if (
      file.size >
      MAX_FILE_SIZE
    ) {
      return "File size must be less than 10MB.";
    }

    return null;
  };

  const handleQuestionFile = (
    file: File | null
  ) => {
    if (!file) return;

    const validationError =
      validateFile(file);

    if (validationError) {
      setError(
        validationError
      );

      if (
        questionRef.current
      ) {
        questionRef.current.value =
          "";
      }

      return;
    }

    setError(null);

    setQuestionPaper(file);
  };

  const handleAnswerFile = (
    file: File | null
  ) => {
    if (!file) return;

    const validationError =
      validateFile(file);

    if (validationError) {
      setError(
        validationError
      );

      if (
        answerRef.current
      ) {
        answerRef.current.value =
          "";
      }

      return;
    }

    setError(null);

    setAnswerSheet(file);
  };

  const removeQuestionPaper =
    () => {
      setQuestionPaper(null);

      if (
        questionRef.current
      ) {
        questionRef.current.value =
          "";
      }
    };

  const removeAnswerSheet =
    () => {
      setAnswerSheet(null);

      if (
        answerRef.current
      ) {
        answerRef.current.value =
          "";
      }
    };

  const handleStartMapping =
    () => {
      if (
        !questionPaper ||
        !answerSheet
      ) {
        setError(
          "Please upload both files."
        );

        return;
      }

      setError(null);

      router.push(
        "/extracting"
      );
    };

  return (
    <div
      className="
        h-screen
        overflow-hidden
        bg-white
      "
    >
      <div className="flex h-full">

        {/* Full sidebar only on upload page */}
        <SidebarFull />

        <div
          className="
            flex
            min-w-0
            flex-1
            flex-col
          "
        >
          <Topbar />

          <main
            className="
              relative
              flex
              min-h-0
              flex-1
              justify-center
              overflow-y-auto

              bg-[radial-gradient(circle_at_50%_38%,_#ffffff_0%,_#f7f7f7_48%,_#e3e3e3_100%)]

              px-[18px]
              pb-[40px]
              pt-[44px]

              md:px-[34px]
              md:pt-[48px]
            "
          >
            <div
              className="
                w-full
                max-w-[980px]
              "
            >
              {/* ===================== */}
              {/* HEADING */}
              {/* ===================== */}

              <div className="text-center">

                <h1
                  className="
                    text-[26px]
                    font-[700]
                    leading-[1.1]
                    tracking-[-1px]
                    text-[#292929]

                    md:text-[36px]
                    md:tracking-[-1.4px]
                  "
                >
                  Upload{" "}

                  <span
                    className="
                      rounded-[7px]
                      bg-[#fff0e9]
                      px-[7px]
                      py-[2px]
                      text-[#ff5933]
                    "
                  >
                    Question Paper
                    &amp; Answer Sheets
                  </span>
                </h1>

                <p
                  className="
                    mt-[14px]
                    text-[13px]
                    font-[400]
                    tracking-[-0.15px]
                    text-[#333]
                  "
                >
                  Upload both files
                  to get started
                </p>

                <TeacherAvatar />
              </div>

              {/* ===================== */}
              {/* UPLOAD CARDS */}
              {/* ===================== */}

              <div
                className="
                  mx-auto
                  mt-[18px]

                  w-full
                  max-w-[900px]

                  rounded-[24px]

                  bg-white/55

                  p-[13px]

                  shadow-[0_22px_55px_rgba(0,0,0,0.09)]
                "
              >
                <div
                  className="
                    grid
                    grid-cols-1
                    gap-[14px]

                    md:grid-cols-2
                  "
                >
                  <UploadCard
                    label="Question Paper"
                    file={
                      questionPaper
                    }
                    onSelect={() =>
                      questionRef.current?.click()
                    }
                    onRemove={
                      removeQuestionPaper
                    }
                  />

                  <UploadCard
                    label="Answer Sheet"
                    file={
                      answerSheet
                    }
                    onSelect={() =>
                      answerRef.current?.click()
                    }
                    onRemove={
                      removeAnswerSheet
                    }
                  />
                </div>
              </div>

              {/* ===================== */}
              {/* INPUTS */}
              {/* ===================== */}

              <input
                ref={questionRef}
                hidden
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp"
                onChange={(event) =>
                  handleQuestionFile(
                    event.target
                      .files?.[0] ??
                    null
                  )
                }
              />

              <input
                ref={answerRef}
                hidden
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp"
                onChange={(event) =>
                  handleAnswerFile(
                    event.target
                      .files?.[0] ??
                    null
                  )
                }
              />

              {/* ===================== */}
              {/* ERROR */}
              {/* ===================== */}

              {error && (
                <div
                  className="
                    mx-auto
                    mt-[15px]
                    max-w-[520px]

                    rounded-[9px]

                    border
                    border-red-100

                    bg-red-50

                    px-[14px]
                    py-[9px]

                    text-center
                    text-[10px]
                    font-[500]
                    text-red-600
                  "
                >
                  {error}
                </div>
              )}

              {/* ===================== */}
              {/* START MAPPING */}
              {/* ===================== */}

              <div
                className="
                  mt-[34px]
                  text-center
                "
              >
                <button
                  type="button"
                  disabled={
                    !bothUploaded
                  }
                  onClick={
                    handleStartMapping
                  }
                  className={`
                    inline-flex

                    h-[45px]
                    min-w-[165px]

                    items-center
                    justify-center

                    gap-[9px]

                    rounded-full

                    px-[23px]

                    text-[12px]
                    font-[500]

                    tracking-[-0.1px]

                    transition-all

                    ${
                      bothUploaded
                        ? `
                          bg-[#303030]
                          text-white

                          shadow-[0_6px_15px_rgba(0,0,0,0.18)]

                          hover:bg-[#222]
                        `
                        : `
                          cursor-not-allowed

                          bg-[#b8b8b8]

                          text-[#efefef]
                        `
                    }
                  `}
                >
                  Start Mapping

                  <ArrowRight
                    size={16}
                    strokeWidth={1.8}
                  />
                </button>

                <p
                  className="
                    mt-[13px]

                    text-[9px]
                    font-[400]

                    tracking-[-0.1px]

                    text-[#8c8c8c]
                  "
                >
                  Once both files are
                  uploaded, you&apos;ll
                  be able to map answers
                  with questions
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}