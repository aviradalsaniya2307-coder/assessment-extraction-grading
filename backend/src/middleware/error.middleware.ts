export function normalizeQuestionNumber(
  value: string | null | undefined
): string | null {
  if (!value) {
    return null;
  }

  let result = value
    .toLowerCase()
    .trim();

  result = result
    .replace(/^question\s*/i, "")
    .replace(/^q\s*/i, "")
    .replace(/\s+/g, "")
    .replace(/\.$/, "");

  // 21.b) -> 21(b)
  result = result.replace(
    /^(\d+)\.([a-z])\)$/i,
    "$1($2)"
  );

  // 21.b -> 21(b)
  result = result.replace(
    /^(\d+)\.([a-z])$/i,
    "$1($2)"
  );

  // 21b -> 21(b)
  result = result.replace(
    /^(\d+)([a-z])$/i,
    "$1($2)"
  );

  return result;
}