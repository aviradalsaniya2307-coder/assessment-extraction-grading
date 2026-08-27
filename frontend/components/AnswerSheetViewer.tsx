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
  useRef,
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
| public/pdf.worker.min.mjs
|
| IMPORTANT:
| Worker version must match React-PDF's pdfjs version.
|
*/

pdfjs.GlobalWorkerOptions.workerSrc =
  "/pdf.worker.min.mjs";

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
| MAIN VIEWER
|--------------------------------------------------------------------------
*/

export default function AnswerSheetViewer({
  data,
  file,
  selectedQuestionId,
  mobile = false,
}: Props) {
  /*
   * Detect file type.
   */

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
   * Find selected mapping.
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
   * Find mapped answer.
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
   * Debugging.
   *
   * Keep this temporarily.
   */
  useEffect(() => {
    console.log(
      "Selected question:",
      selectedQuestionId
    );

    console.log(
      "Selected mapping:",
      selectedMapping
    );

    console.log(
      "Selected answer:",
      selectedAnswer
    );

    console.log(
      "Selected regions:",
      selectedAnswer?.regions
    );
  }, [
    selectedQuestionId,
    selectedMapping,
    selectedAnswer,
  ]);

  /*
   * PDF
   */

  if (isPdf) {
    return (
      <PdfViewer
        file={file}
        regions={
          selectedAnswer?.regions ??
          []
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
   * IMAGE
   */

  if (isImage) {
    return (
      <ImageViewer
        file={file}
        regions={
          selectedAnswer?.regions ??
          []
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
   * Unsupported
   */

  return (
    <section
      className="
        flex flex-1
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
  regions,
  questionNumber,
  mobile,
}: {
  file: File;

  regions: AnswerRegion[];

  questionNumber: string;

  mobile: boolean;
}) {
  const [
    pdfUrl,
    setPdfUrl,
  ] = useState<string | null>(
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

  const [scale, setScale] =
    useState(
      mobile ? 0.7 : 1.05
    );

  const [
    pdfError,
    setPdfError,
  ] = useState<string | null>(
    null
  );

  /*
   * File → object URL.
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
   * When user selects a question,
   * go directly to the first
   * answer region.
   */

  useEffect(() => {
    const firstRegion =
      regions[0];

    if (!firstRegion) {
      return;
    }

    setPageNumber(
      Math.max(
        1,
        firstRegion.page
      )
    );
  }, [regions]);

  /*
   * Only render highlights
   * belonging to visible page.
   */

  const currentRegions =
    regions.filter(
      (region) =>
        region.page === pageNumber
    );

  return (
    <ViewerShell
      mobile={mobile}
      title="Answer Sheet"
      toolbar={
        <>
          {/* Zoom */}
          <div
            className="
              flex items-center
              overflow-hidden
              rounded-[7px]
              bg-[#494949]
            "
          >
            <button
              type="button"
              onClick={() =>
                setScale((value) =>
                  Math.max(
                    0.5,
                    value - 0.1
                  )
                )
              }
              className="
                flex h-[30px]
                w-[31px]
                items-center
                justify-center
                hover:bg-[#555]
              "
            >
              <Minus size={12} />
            </button>

            <span
              className="
                min-w-[50px]
                text-center
                text-[9px]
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
                setScale((value) =>
                  Math.min(
                    2,
                    value + 0.1
                  )
                )
              }
              className="
                flex h-[30px]
                w-[31px]
                items-center
                justify-center
                hover:bg-[#555]
              "
            >
              <Plus size={12} />
            </button>
          </div>

          {/* Pages */}
          <div
            className="
              flex items-center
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
                flex h-[30px]
                w-[30px]
                items-center
                justify-center
                disabled:opacity-30
              "
            >
              <ChevronLeft
                size={12}
              />
            </button>

            <span
              className="
                min-w-[80px]
                text-center
                text-[8px]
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
                flex h-[30px]
                w-[30px]
                items-center
                justify-center
                disabled:opacity-30
              "
            >
              <ChevronRight
                size={12}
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
            flex min-h-full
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

              console.log(
                "PDF loaded:",
                numPages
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
            {/*
             * IMPORTANT:
             *
             * w-fit means this wrapper
             * gets EXACTLY the same
             * width as the PDF page.
             *
             * Therefore percentage
             * highlights line up.
             */}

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

              <HighlightLayer
                regions={
                  currentRegions
                }
                questionNumber={
                  questionNumber
                }
              />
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
|
| PNG
| JPG
| JPEG
| WEBP
|
*/

function ImageViewer({
  file,
  regions,
  questionNumber,
  mobile,
}: {
  file: File;

  regions: AnswerRegion[];

  questionNumber: string;

  mobile: boolean;
}) {
  const [
    imageUrl,
    setImageUrl,
  ] = useState<string | null>(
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
   * For one image upload,
   * it represents page 1.
   */

const imageRegions = regions;
  /*
   * File → object URL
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

  /*
   * Calculate exact rendered
   * image dimensions.
   */

  const renderedWidth =
    naturalWidth
      ? naturalWidth * scale
      : 0;

  const renderedHeight =
    naturalHeight
      ? naturalHeight * scale
      : 0;

  return (
    <ViewerShell
      mobile={mobile}
      title="Answer Sheet"
      toolbar={
        <div
          className="
            flex items-center
            overflow-hidden
            rounded-[7px]
            bg-[#494949]
          "
        >
          <button
            type="button"
            onClick={() =>
              setScale((value) =>
                Math.max(
                  0.2,
                  value - 0.1
                )
              )
            }
            className="
              flex h-[30px]
              w-[31px]
              items-center
              justify-center
            "
          >
            <Minus size={12} />
          </button>

          <span
            className="
              min-w-[50px]
              text-center
              text-[9px]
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
              setScale((value) =>
                Math.min(
                  2,
                  value + 0.1
                )
              )
            }
            className="
              flex h-[30px]
              w-[31px]
              items-center
              justify-center
            "
          >
            <Plus size={12} />
          </button>
        </div>
      }
    >
      {!imageUrl ? (
        <ViewerLoading />
      ) : (
        <div
          className="
            flex min-h-full
            justify-center
            overflow-auto
          "
        >
          {/*
           * IMPORTANT:
           *
           * This wrapper receives the
           * EXACT pixel width/height
           * of the rendered image.
           *
           * HighlightLayer uses the
           * SAME wrapper.
           */}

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
              onLoad={(event) => {
                const image =
                  event.currentTarget;

                console.log(
                  "Image natural dimensions:",
                  image.naturalWidth,
                  image.naturalHeight
                );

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
                <HighlightLayer
                  regions={
                    imageRegions
                  }
                  questionNumber={
                    questionNumber
                  }
                />
              )}
          </div>
        </div>
      )}
    </ViewerShell>
  );
}

/*
|--------------------------------------------------------------------------
| COMMON HIGHLIGHT LAYER
|--------------------------------------------------------------------------
|
| Works for:
|
| PDF
| PNG
| JPG
| JPEG
| WEBP
|
*/

function HighlightLayer({
  regions,
  questionNumber,
}: {
  regions: AnswerRegion[];

  questionNumber: string;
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
        (region, index) => (
          <AnswerHighlight
            key={`${region.page}-${index}`}
            region={region}
            questionNumber={
              questionNumber
            }
          />
        )
      )}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| SINGLE BOUNDING BOX
|--------------------------------------------------------------------------
*/

function AnswerHighlight({
  region,
  questionNumber,
}: {
  region: AnswerRegion;

  questionNumber: string;
}) {
  const [
    rawYMin,
    rawXMin,
    rawYMax,
    rawXMax,
  ] = region.box_2d;

  /*
   * Defensive clamping.
   *
   * Prevent bad model output
   * from breaking CSS.
   */

  const yMin = clamp(
    rawYMin,
    0,
    1000
  );

  const xMin = clamp(
    rawXMin,
    0,
    1000
  );

  const yMax = clamp(
    rawYMax,
    yMin,
    1000
  );

  const xMax = clamp(
    rawXMax,
    xMin,
    1000
  );

  /*
   * Gemini:
   *
   * 0 - 1000
   *
   * Convert to percentages.
   */

  const top =
    (yMin / 1000) * 100;

  const left =
    (xMin / 1000) * 100;

  const width =
    ((xMax - xMin) /
      1000) *
    100;

  const height =
    ((yMax - yMin) /
      1000) *
    100;

  /*
   * Debug this if highlight
   * appears in wrong location.
   */

  console.log(
    "Highlight:",
    {
      questionNumber,
      box: region.box_2d,
      top,
      left,
      width,
      height,
    }
  );

  return (
    <>
      {/* Green label */}
      <div
        className="
          absolute
          z-30
          rounded-[5px]
          bg-[#27b62c]
          px-[7px]
          py-[3px]
          text-[9px]
          font-bold
          leading-none
          text-white
          shadow
        "
        style={{
          left: `${left}%`,

          top: `max(
            0px,
            calc(${top}% - 18px)
          )`,
        }}
      >
        {questionNumber
          ? `Q${questionNumber}`
          : "Answer"}
      </div>

      {/* Highlight box */}
      <div
        className="
          absolute
          z-20
          rounded-[9px]
          border-[2px]
          border-[#28c42d]
          bg-[#46d34b]/15
          shadow-[0_0_0_1px_rgba(255,255,255,0.35)]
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
|--------------------------------------------------------------------------
| COMMON SHELL
|--------------------------------------------------------------------------
*/

function ViewerShell({
  title,
  toolbar,
  children,
  mobile,
}: {
  title: string;

  toolbar: React.ReactNode;

  children: React.ReactNode;

  mobile: boolean;
}) {
  return (
    <section
      className={`
        flex min-h-0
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
          flex min-h-[52px]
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
            flex items-center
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

function ViewerLoading() {
  return (
    <div
      className="
        flex min-h-[500px]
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

function ViewerError({
  message,
}: {
  message: string;
}) {
  return (
    <div
      className="
        flex min-h-[500px]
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

function clamp(
  value: number,
  min: number,
  max: number
) {
  return Math.min(
    Math.max(value, min),
    max
  );
}