"use client";

import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";

import {
  Document,
  Page,
  pdfjs,
} from "react-pdf";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import type {
  AnswerRegion,
  AssessmentData,
} from "@/lib/types";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

/*
|--------------------------------------------------------------------------
| PDF WORKER
|--------------------------------------------------------------------------
|
| Keep this path if you already have:
|
| public/pdf.worker.min.mjs
|
| Your pdf.js worker version must match the version used by react-pdf.
|
*/

pdfjs.GlobalWorkerOptions.workerSrc =
  "/pdf.worker.min.mjs";

/*
|--------------------------------------------------------------------------
| PROPS
|--------------------------------------------------------------------------
*/

interface Props {
  data: AssessmentData;
  file: File;
  selectedQuestionId:
    | string
    | null;
  mobile?: boolean;
}

/*
|--------------------------------------------------------------------------
| MAIN COMPONENT
|--------------------------------------------------------------------------
*/

export default function AnswerSheetViewer({
  data,
  file,
  selectedQuestionId,
  mobile = false,
}: Props) {
  const fileName =
    file.name.toLowerCase();

  const isPdf =
    file.type ===
      "application/pdf" ||
    fileName.endsWith(".pdf");

  const isImage =
    file.type.startsWith(
      "image/"
    ) ||
    /\.(png|jpg|jpeg|webp)$/i.test(
      fileName
    );

  /*
  |--------------------------------------------------------------------------
  | FIND SELECTED QUESTION MAPPING
  |--------------------------------------------------------------------------
  */

  const selectedMapping =
    useMemo(() => {
      if (!selectedQuestionId) {
        return null;
      }

      return (
        data.mappings.find(
          (mapping) =>
            mapping.questionId ===
            selectedQuestionId
        ) ?? null
      );
    }, [
      data.mappings,
      selectedQuestionId,
    ]);

  /*
  |--------------------------------------------------------------------------
  | FIND SELECTED / MATCHED ANSWER
  |--------------------------------------------------------------------------
  */

  const selectedAnswer =
    useMemo(() => {
      if (
        !selectedMapping?.answerId
      ) {
        return null;
      }

      return (
        data.answers.find(
          (answer) =>
            answer.id ===
            selectedMapping.answerId
        ) ?? null
      );
    }, [
      data.answers,
      selectedMapping,
    ]);

  /*
  |--------------------------------------------------------------------------
  | FIND ALL UNMATCHED ANSWERS
  |--------------------------------------------------------------------------
  |
  | Example:
  |
  | data.unmatchedAnswers = [
  |   "answer-24"
  | ]
  |
  | We find the full answer object inside data.answers.
  |
  */

  const unmatchedAnswerObjects =
    useMemo(() => {
      return data.unmatchedAnswers
        .map((answerId) =>
          data.answers.find(
            (answer) =>
              answer.id ===
              answerId
          )
        )
        .filter(
          (
            answer
          ): answer is NonNullable<
            typeof answer
          > => Boolean(answer)
        );
    }, [
      data.unmatchedAnswers,
      data.answers,
    ]);

  /*
  |--------------------------------------------------------------------------
  | GET ALL UNMATCHED REGIONS
  |--------------------------------------------------------------------------
  |
  | Every unmatched answer can have one or more regions.
  |
  | These are highlighted automatically in ORANGE.
  |
  */

  const unmatchedRegions =
    useMemo(() => {
      return unmatchedAnswerObjects.flatMap(
        (answer) =>
          answer.regions ?? []
      );
    }, [
      unmatchedAnswerObjects,
    ]);

  /*
  |--------------------------------------------------------------------------
  | PDF VIEWER
  |--------------------------------------------------------------------------
  */

  if (isPdf) {
    return (
      <PdfViewer
        file={file}
        selectedRegions={
          selectedAnswer?.regions ??
          []
        }
        unmatchedRegions={
          unmatchedRegions
        }
        questionNumber={
          selectedMapping?.questionNumber ??
          ""
        }
        mobile={mobile}
      />
    );
  }

  /*
  |--------------------------------------------------------------------------
  | IMAGE VIEWER
  |--------------------------------------------------------------------------
  */

  if (isImage) {
    return (
      <ImageViewer
        file={file}
        selectedRegions={
          selectedAnswer?.regions ??
          []
        }
        unmatchedRegions={
          unmatchedRegions
        }
        questionNumber={
          selectedMapping?.questionNumber ??
          ""
        }
        mobile={mobile}
      />
    );
  }

  return (
    <section
      className="
        flex
        flex-1
        items-center
        justify-center
        rounded-[12px]
        bg-[#3c3c3c]
        text-sm
        text-red-300
      "
    >
      Unsupported file format
    </section>
  );
}

/*
|--------------------------------------------------------------------------
| PDF VIEWER
|--------------------------------------------------------------------------
*/

function PdfViewer({
  file,
  selectedRegions,
  unmatchedRegions,
  questionNumber,
  mobile,
}: {
  file: File;

  selectedRegions: AnswerRegion[];

  unmatchedRegions: AnswerRegion[];

  questionNumber: string;

  mobile: boolean;
}) {
  const [
    pdfUrl,
    setPdfUrl,
  ] =
    useState<string | null>(
      null
    );

  const [
    numPages,
    setNumPages,
  ] = useState(0);

  const [
    pageNumber,
    setPageNumber,
  ] = useState(1);

  const [
    scale,
    setScale,
  ] = useState(
    mobile ? 0.7 : 1.05
  );

  const [
    pdfError,
    setPdfError,
  ] =
    useState<string | null>(
      null
    );

  /*
  |--------------------------------------------------------------------------
  | CREATE LOCAL PDF URL
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const url =
      URL.createObjectURL(file);

    setPdfUrl(url);

    return () => {
      URL.revokeObjectURL(
        url
      );
    };
  }, [file]);

  /*
  |--------------------------------------------------------------------------
  | JUMP TO SELECTED MATCHED ANSWER
  |--------------------------------------------------------------------------
  |
  | When teacher clicks Q17, Q19 etc.,
  | jump to the page containing that answer.
  |
  */

  useEffect(() => {
    const firstRegion =
      selectedRegions[0];

    if (!firstRegion) {
      return;
    }

    setPageNumber(
      Math.max(
        1,
        firstRegion.page
      )
    );
  }, [
    selectedRegions,
  ]);

  /*
  |--------------------------------------------------------------------------
  | MATCHED REGIONS FOR CURRENT PDF PAGE
  |--------------------------------------------------------------------------
  */

  const currentSelectedRegions =
    selectedRegions.filter(
      (region) =>
        region.page ===
        pageNumber
    );

  /*
  |--------------------------------------------------------------------------
  | UNMATCHED REGIONS FOR CURRENT PDF PAGE
  |--------------------------------------------------------------------------
  |
  | This is what makes something like Q24 automatically
  | show an orange box.
  |
  */

  const currentUnmatchedRegions =
    unmatchedRegions.filter(
      (region) =>
        region.page ===
        pageNumber
    );

  return (
    <ViewerShell
      mobile={mobile}
      title="Answer Sheet"
      toolbar={
        <>
          {/* ==================== */}
          {/* ZOOM CONTROLS */}
          {/* ==================== */}

          <div
            className="
              flex
              items-center
              overflow-hidden
              rounded-[7px]
              bg-[#494949]
            "
          >
            <button
              type="button"
              onClick={() =>
                setScale(
                  (value) =>
                    Math.max(
                      0.5,
                      value -
                        0.1
                    )
                )
              }
              className="
                flex
                h-[32px]
                w-[32px]
                items-center
                justify-center
                transition
                hover:bg-[#555]
              "
            >
              <Minus
                size={13}
              />
            </button>

            <span
              className="
                min-w-[55px]
                text-center
                text-[10px]
                font-semibold
              "
            >
              {Math.round(
                scale * 100
              )}
              %
            </span>

            <button
              type="button"
              onClick={() =>
                setScale(
                  (value) =>
                    Math.min(
                      2,
                      value +
                        0.1
                    )
                )
              }
              className="
                flex
                h-[32px]
                w-[32px]
                items-center
                justify-center
                transition
                hover:bg-[#555]
              "
            >
              <Plus
                size={13}
              />
            </button>
          </div>

          {/* ==================== */}
          {/* PAGE CONTROLS */}
          {/* ==================== */}

          <div
            className="
              flex
              items-center
              overflow-hidden
              rounded-[7px]
              bg-[#494949]
            "
          >
            <button
              type="button"
              disabled={
                pageNumber <= 1
              }
              onClick={() =>
                setPageNumber(
                  (current) =>
                    Math.max(
                      1,
                      current - 1
                    )
                )
              }
              className="
                flex
                h-[32px]
                w-[32px]
                items-center
                justify-center
                transition
                hover:bg-[#555]
                disabled:cursor-not-allowed
                disabled:opacity-30
              "
            >
              <ChevronLeft
                size={13}
              />
            </button>

            <span
              className="
                min-w-[90px]
                text-center
                text-[9px]
                font-medium
              "
            >
              Page {pageNumber} of{" "}
              {numPages || "—"}
            </span>

            <button
              type="button"
              disabled={
                !numPages ||
                pageNumber >=
                  numPages
              }
              onClick={() =>
                setPageNumber(
                  (current) =>
                    Math.min(
                      numPages,
                      current + 1
                    )
                )
              }
              className="
                flex
                h-[32px]
                w-[32px]
                items-center
                justify-center
                transition
                hover:bg-[#555]
                disabled:cursor-not-allowed
                disabled:opacity-30
              "
            >
              <ChevronRight
                size={13}
              />
            </button>
          </div>
        </>
      }
    >
      {!pdfUrl ? (
        <ViewerLoading />
      ) : (
        <div
          className="
            flex
            min-h-full
            justify-center
          "
        >
          <Document
            file={pdfUrl}
            onLoadSuccess={({
              numPages,
            }) => {
              setNumPages(
                numPages
              );

              setPdfError(
                null
              );
            }}
            onLoadError={(
              error
            ) => {
              console.error(
                "PDF load error:",
                error
              );

              setPdfError(
                error.message
              );
            }}
            loading={
              <ViewerLoading />
            }
            error={
              <ViewerError
                message={
                  pdfError ??
                  "Could not load PDF"
                }
              />
            }
          >
            <div
              className="
                relative
                w-fit
                overflow-visible
              "
            >
              <Page
                pageNumber={
                  pageNumber
                }
                scale={scale}
                renderTextLayer={
                  false
                }
                renderAnnotationLayer={
                  false
                }
              />

              {/* ===================================== */}
              {/* GREEN - CURRENT SELECTED ANSWER */}
              {/* ===================================== */}

              {questionNumber &&
                currentSelectedRegions.length >
                  0 && (
                  <HighlightLayer
                    regions={
                      currentSelectedRegions
                    }
                    questionNumber={
                      questionNumber
                    }
                    type="matched"
                  />
                )}

              {/* ===================================== */}
              {/* ORANGE - ALL UNMATCHED ANSWERS */}
              {/* ===================================== */}

              {currentUnmatchedRegions.length >
                0 && (
                <HighlightLayer
                  regions={
                    currentUnmatchedRegions
                  }
                  questionNumber=""
                  type="unmatched"
                />
              )}
            </div>
          </Document>
        </div>
      )}
    </ViewerShell>
  );
}

/*
|--------------------------------------------------------------------------
| IMAGE VIEWER
|--------------------------------------------------------------------------
*/

function ImageViewer({
  file,
  selectedRegions,
  unmatchedRegions,
  questionNumber,
  mobile,
}: {
  file: File;

  selectedRegions: AnswerRegion[];

  unmatchedRegions: AnswerRegion[];

  questionNumber: string;

  mobile: boolean;
}) {
  const [
    imageUrl,
    setImageUrl,
  ] =
    useState<string | null>(
      null
    );

  const [
    naturalWidth,
    setNaturalWidth,
  ] = useState(0);

  const [
    naturalHeight,
    setNaturalHeight,
  ] = useState(0);

  const [
    scale,
    setScale,
  ] = useState(
    mobile ? 0.6 : 0.9
  );

  /*
  |--------------------------------------------------------------------------
  | CREATE LOCAL IMAGE URL
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const url =
      URL.createObjectURL(file);

    setImageUrl(url);

    return () => {
      URL.revokeObjectURL(
        url
      );
    };
  }, [file]);

  const renderedWidth =
    naturalWidth
      ? naturalWidth * scale
      : 0;

  const renderedHeight =
    naturalHeight
      ? naturalHeight * scale
      : 0;

  /*
  |--------------------------------------------------------------------------
  | IMPORTANT FOR IMAGE UPLOADS
  |--------------------------------------------------------------------------
  |
  | Do NOT filter regions using region.page for standalone
  | PNG/JPG/JPEG/WEBP uploads.
  |
  | Gemini may return page=2 because the handwritten image itself
  | contains a printed page number.
  |
  */

  return (
    <ViewerShell
      mobile={mobile}
      title="Answer Sheet"
      toolbar={
        <div
          className="
            flex
            items-center
            overflow-hidden
            rounded-[7px]
            bg-[#494949]
          "
        >
          <button
            type="button"
            onClick={() =>
              setScale(
                (value) =>
                  Math.max(
                    0.2,
                    value - 0.1
                  )
              )
            }
            className="
              flex
              h-[32px]
              w-[32px]
              items-center
              justify-center
              transition
              hover:bg-[#555]
            "
          >
            <Minus
              size={13}
            />
          </button>

          <span
            className="
              min-w-[55px]
              text-center
              text-[10px]
              font-semibold
            "
          >
            {Math.round(
              scale * 100
            )}
            %
          </span>

          <button
            type="button"
            onClick={() =>
              setScale(
                (value) =>
                  Math.min(
                    2,
                    value + 0.1
                  )
              )
            }
            className="
              flex
              h-[32px]
              w-[32px]
              items-center
              justify-center
              transition
              hover:bg-[#555]
            "
          >
            <Plus
              size={13}
            />
          </button>
        </div>
      }
    >
      {!imageUrl ? (
        <ViewerLoading />
      ) : (
        <div
          className="
            flex
            min-h-full
            justify-center
            overflow-auto
          "
        >
          <div
            className="
              relative
              shrink-0
            "
            style={{
              width:
                renderedWidth ||
                undefined,

              height:
                renderedHeight ||
                undefined,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt="Student answer sheet"
              draggable={false}
              onLoad={(
                event
              ) => {
                const image =
                  event.currentTarget;

                setNaturalWidth(
                  image.naturalWidth
                );

                setNaturalHeight(
                  image.naturalHeight
                );
              }}
              style={{
                width:
                  renderedWidth ||
                  "auto",

                height:
                  renderedHeight ||
                  "auto",

                display:
                  "block",
              }}
            />

            {naturalWidth >
              0 &&
              naturalHeight >
                0 && (
                <>
                  {/* =============================== */}
                  {/* GREEN SELECTED ANSWER */}
                  {/* =============================== */}

                  {questionNumber &&
                    selectedRegions.length >
                      0 && (
                      <HighlightLayer
                        regions={
                          selectedRegions
                        }
                        questionNumber={
                          questionNumber
                        }
                        type="matched"
                      />
                    )}

                  {/* =============================== */}
                  {/* ORANGE UNMATCHED ANSWERS */}
                  {/* =============================== */}

                  {unmatchedRegions.length >
                    0 && (
                    <HighlightLayer
                      regions={
                        unmatchedRegions
                      }
                      questionNumber=""
                      type="unmatched"
                    />
                  )}
                </>
              )}
          </div>
        </div>
      )}
    </ViewerShell>
  );
}

/*
|--------------------------------------------------------------------------
| HIGHLIGHT LAYER
|--------------------------------------------------------------------------
*/

function HighlightLayer({
  regions,
  questionNumber,
  type,
}: {
  regions: AnswerRegion[];

  questionNumber: string;

  type:
    | "matched"
    | "unmatched";
}) {
  return (
    <div
      className="
        pointer-events-none
        absolute
        inset-0
        z-20
      "
    >
      {regions.map(
        (
          region,
          index
        ) => (
          <AnswerHighlight
            key={`${type}-${region.page}-${index}`}
            region={region}
            questionNumber={
              questionNumber
            }
            type={type}
          />
        )
      )}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| SINGLE HIGHLIGHT
|--------------------------------------------------------------------------
|
| matched   = GREEN
| unmatched = ORANGE
|
*/

function AnswerHighlight({
  region,
  questionNumber,
  type,
}: {
  region: AnswerRegion;
  questionNumber: string;
  type: "matched" | "unmatched";
}) {
  const [
    rawYMin,
    rawXMin,
    rawYMax,
    rawXMax,
  ] = region.box_2d;

  const yMin = clamp(rawYMin, 0, 1000);
  const xMin = clamp(rawXMin, 0, 1000);
  const yMax = clamp(rawYMax, yMin, 1000);
  const xMax = clamp(rawXMax, xMin, 1000);

  const top = (yMin / 1000) * 100;
  const left = (xMin / 1000) * 100;
  const width = ((xMax - xMin) / 1000) * 100;
  const height = ((yMax - yMin) / 1000) * 100;

  const isUnmatched = type === "unmatched";

  /*
   * MATCHED ANSWER
   * Green highlight
   */
  if (!isUnmatched) {
    return (
      <>
        {/* Question label */}
        <div
          className="
            absolute
            z-30
            whitespace-nowrap
            rounded-[6px]
            bg-[#20b72b]
            px-[9px]
            py-[5px]
            text-[11px]
            font-bold
            leading-none
            text-white
            shadow-sm
          "
          style={{
            left: `${left}%`,
            top: `max(0px, calc(${top}% - 25px))`,
          }}
        >
          Q{questionNumber}
        </div>

        {/* Green answer box */}
        <div
          className="
            absolute
            z-20
            rounded-[8px]
            border-[2px]
            border-[#20c532]
            bg-[#38d84a]/10
          "
          style={{
            top: `${top}%`,
            left: `${left}%`,
            width: `${width}%`,
            height: `${height}%`,
          }}
        />
      </>
    );
  }

  /*
   * UNMATCHED ANSWER
   * Red highlight
   * Tooltip appears only on hover
   */
  return (
    <div
      className="
        group
        pointer-events-auto
        absolute
        z-30
      "
      style={{
        top: `${top}%`,
        left: `${left}%`,
        width: `${width}%`,
        height: `${height}%`,
      }}
    >
      {/* Red unmatched highlight */}
      <div
        className="
          absolute
          inset-0
          cursor-help
          rounded-[8px]
          border-[2px]
          border-[#ef4444]
          bg-[#ef4444]/10
          transition-all
          duration-200

          group-hover:border-[#dc2626]
          group-hover:bg-[#ef4444]/20
          group-hover:shadow-[0_0_0_2px_rgba(239,68,68,0.15)]
        "
      />

      {/* Hover message */}
      <div
        className="
          pointer-events-none
          absolute
          bottom-[calc(100%+8px)]
          left-0
          z-50
          w-max
          max-w-[250px]

          translate-y-[4px]
          rounded-[8px]
          bg-[#dc2626]
          px-[12px]
          py-[8px]

          text-[11px]
          font-semibold
          leading-[16px]
          text-white

          opacity-0
          shadow-lg

          transition-all
          duration-150

          group-hover:translate-y-0
          group-hover:opacity-100
        "
      >
        This answer doesn&apos;t match any question

        {/* Tooltip arrow */}
        <span
          className="
            absolute
            left-[14px]
            top-full

            h-0
            w-0

            border-l-[6px]
            border-r-[6px]
            border-t-[6px]

            border-l-transparent
            border-r-transparent
            border-t-[#dc2626]
          "
        />
      </div>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| VIEWER SHELL
|--------------------------------------------------------------------------
*/

function ViewerShell({
  title,
  toolbar,
  children,
  mobile,
}: {
  title: string;

  toolbar:
    React.ReactNode;

  children:
    React.ReactNode;

  mobile: boolean;
}) {
  return (
    <section
      className={`
        flex
        min-h-0
        flex-col
        overflow-hidden
        rounded-[12px]
        bg-[#3d3d3d]

        ${
          mobile
            ? "h-full w-full"
            : "flex-1"
        }
      `}
    >
      <header
        className="
          flex
          min-h-[52px]
          shrink-0
          items-center
          justify-between
          bg-[#313131]
          px-[14px]
          text-white
        "
      >
        <p
          className="
            text-[12px]
            font-medium
          "
        >
          {title}
        </p>

        <div
          className="
            flex
            items-center
            gap-[8px]
          "
        >
          {toolbar}
        </div>
      </header>

      <div
        className="
          min-h-0
          flex-1
          overflow-auto
          bg-[#3d3d3d]
          p-[10px]
        "
      >
        {children}
      </div>
    </section>
  );
}

/*
|--------------------------------------------------------------------------
| LOADING
|--------------------------------------------------------------------------
*/

function ViewerLoading() {
  return (
    <div
      className="
        flex
        min-h-[500px]
        items-center
        justify-center
        text-sm
        text-white
      "
    >
      Loading answer sheet...
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| ERROR
|--------------------------------------------------------------------------
*/

function ViewerError({
  message,
}: {
  message: string;
}) {
  return (
    <div
      className="
        flex
        min-h-[500px]
        flex-col
        items-center
        justify-center
        gap-2
        text-center
      "
    >
      <p
        className="
          text-[16px]
          font-semibold
          text-red-300
        "
      >
        Could not load document
      </p>

      <p
        className="
          max-w-[450px]
          text-[11px]
          text-red-200
        "
      >
        {message}
      </p>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| HELPER
|--------------------------------------------------------------------------
*/

function clamp(
  value: number,
  min: number,
  max: number
) {
  return Math.min(
    Math.max(
      value,
      min
    ),
    max
  );
}