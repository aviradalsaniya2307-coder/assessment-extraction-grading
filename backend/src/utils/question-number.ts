export function normalizeQuestionNumber(
  value: string | null | undefined
): string | null {
  if (!value) {
    return null;
  }

  let normalized = value
    .toLowerCase()
    .trim();

  normalized = normalized
    .replace(/^answer\s*/i, "")
    .replace(/^ans\.?\s*/i, "")
    .replace(/^q(?:uestion)?\.?\s*/i, "")
    .trim();

  normalized = normalized.replace(/\s+/g, "");

  // 11a -> 11(a)
  const simpleSubPart = normalized.match(
    /^(\d+)([a-z])$/
  );

  if (simpleSubPart) {
    return `${simpleSubPart[1]}(${simpleSubPart[2]})`;
  }

  // 11-a -> 11(a)
  const dashedSubPart = normalized.match(
    /^(\d+)[.-]?([a-z])$/
  );

  if (dashedSubPart) {
    return `${dashedSubPart[1]}(${dashedSubPart[2]})`;
  }

  return normalized;
}