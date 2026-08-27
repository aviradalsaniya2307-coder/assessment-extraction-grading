"use client";

import {
  FileImage,
  Upload,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

interface Props {
  label: string;
  file: File | null;
  onSelect: () => void;
  onRemove: () => void;
}

export default function UploadCard({
  label,
  file,
  onSelect,
  onRemove,
}: Props) {
  const [pageCount, setPageCount] =
    useState<number | null>(null);

  const [readingPages, setReadingPages] =
    useState(false);

  const isPdf =
    file?.type === "application/pdf" ||
    file?.name
      .toLowerCase()
      .endsWith(".pdf");

  /*
   * Read PDF page count safely.
   * For images, treat the uploaded image as 1 page.
   */
  useEffect(() => {
    let cancelled = false;

    async function readPages() {
      if (!file) {
        setPageCount(null);
        setReadingPages(false);
        return;
      }

      if (!isPdf) {
        setPageCount(1);
        setReadingPages(false);
        return;
      }

      try {
        setReadingPages(true);
        setPageCount(null);

        const {
          PDFDocument,
        } = await import("pdf-lib");

        const arrayBuffer =
          await file.arrayBuffer();

        const pdf =
          await PDFDocument.load(
            arrayBuffer,
            {
              ignoreEncryption: true,
            }
          );

        if (!cancelled) {
          setPageCount(
            pdf.getPageCount()
          );
        }
      } catch (error) {
        console.error(
          "Failed to read PDF page count:",
          error
        );

        if (!cancelled) {
          setPageCount(null);
        }
      } finally {
        if (!cancelled) {
          setReadingPages(false);
        }
      }
    }

    readPages();

    return () => {
      cancelled = true;
    };
  }, [file, isPdf]);

  const formatSize = (
    bytes: number
  ) => {
    const mb =
      bytes / 1024 / 1024;

    if (mb >= 1) {
      return `${Number(
        mb.toFixed(1)
      )}MB`;
    }

    return `${Math.round(
      bytes / 1024
    )}KB`;
  };

  const getPageLabel = () => {
    if (readingPages) {
      return "Reading...";
    }

    if (
      pageCount !== null
    ) {
      return `${pageCount} ${
        pageCount === 1
          ? "Page"
          : "Pages"
      }`;
    }

    return isPdf
      ? "PDF"
      : "Image";
  };

  return (
    <div
      role={
        !file
          ? "button"
          : undefined
      }
      tabIndex={
        !file
          ? 0
          : undefined
      }
      onClick={
        !file
          ? onSelect
          : undefined
      }
      onKeyDown={(event) => {
        if (
          !file &&
          (
            event.key === "Enter" ||
            event.key === " "
          )
        ) {
          event.preventDefault();
          onSelect();
        }
      }}
      className={`
        relative
        flex
        h-[180px]
        w-full
        items-center
        justify-center
        rounded-[20px]
        border
        border-dashed
        border-[#c6c6c6]
        bg-white
        transition-all
        duration-200
        md:h-[205px]

        ${
          !file
            ? `
              cursor-pointer
              hover:border-[#ff6540]
              hover:bg-[#fffdfc]
            `
            : ""
        }
      `}
    >
      {!file ? (
        /* ===================== */
        /* EMPTY STATE */
        /* ===================== */

        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            text-center
          "
        >
          <div
            className="
              flex
              h-[54px]
              w-[54px]
              items-center
              justify-center
              rounded-[10px]
              bg-[#f3f3f3]
              text-[#333]
            "
          >
            <Upload
              size={26}
              strokeWidth={2}
            />
          </div>

          <p
            className="
              mt-[20px]
              text-[16px]
              font-[600]
              tracking-[-0.4px]
              text-[#262626]
            "
          >
            Upload{" "}

            <span className="text-[#ff5933]">
              {label}
            </span>
          </p>

          <p
            className="
              mt-[5px]
              text-[11px]
              font-[400]
              text-[#aaa]
            "
          >
            Max 10MB
          </p>
        </div>
      ) : (
        /* ===================== */
        /* FILLED STATE */
        /* ===================== */

        <>
          <div
            className="
              relative
              flex
              min-h-[80px]
              w-[78%]
              max-w-[390px]
              items-center
              gap-[16px]
              rounded-[12px]
              bg-[#f5f5f5]
              px-[18px]
              py-[14px]
            "
          >
            {/* File icon */}

            {isPdf ? (
              <div
                className="
                  flex
                  h-[40px]
                  w-[33px]
                  shrink-0
                  items-center
                  justify-center
                  rounded-[5px]
                  bg-[#ef574e]
                  text-[9px]
                  font-[700]
                  text-white
                "
              >
                PDF
              </div>
            ) : (
              <div
                className="
                  flex
                  h-[40px]
                  w-[40px]
                  shrink-0
                  items-center
                  justify-center
                  rounded-[6px]
                  bg-[#ededed]
                  text-[#555]
                "
              >
                <FileImage
                  size={20}
                  strokeWidth={1.8}
                />
              </div>
            )}

            {/* File information */}

            <div
              className="
                min-w-0
                flex-1
                text-left
              "
            >
              <p
                className="
                  truncate
                  text-[16px]
                  font-[600]
                  leading-[21px]
                  tracking-[-0.35px]
                  text-[#303030]
                "
              >
                {file.name}
              </p>

              <div
                className="
                  mt-[4px]
                  flex
                  items-center
                  gap-[7px]
                  whitespace-nowrap
                  text-[13px]
                  font-[400]
                  text-[#929292]
                "
              >
                <span>
                  {formatSize(
                    file.size
                  )}
                </span>

                <span>•</span>

                <span>
                  {getPageLabel()}
                </span>
              </div>
            </div>

            {/* Remove button - attached to the file chip like Figma */}

            <button
              type="button"
              aria-label={`Remove ${label}`}
              onClick={(event) => {
                event.stopPropagation();
                onRemove();
              }}
              className="
                absolute
                -right-[13px]
                -top-[13px]
                flex
                h-[31px]
                w-[31px]
                items-center
                justify-center
                rounded-full
                bg-[#595959]
                text-white
                shadow-[0_3px_8px_rgba(0,0,0,0.18)]
                transition
                hover:bg-[#333]
              "
            >
              <X
                size={17}
                strokeWidth={2}
              />
            </button>
          </div>
        </>
      )}
    </div>
  );
}