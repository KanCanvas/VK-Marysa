const isValidNumericId = (value: string | number) => {
  const numericId = Number(value);
  if (!Number.isFinite(numericId)) {
    return null;
  }
  const normalized = Math.trunc(numericId);
  return normalized > 0 ? normalized : null;
};

export const getPosterSrc = (value: string | number | undefined | null) => {
  if (value === undefined || value === null) {
    return "";
  }
  const normalized = isValidNumericId(value);
  if (normalized === null) {
    return "";
  }
  return `/src/Макет VK Маруся для диплома/top-${normalized}.png`;
};

