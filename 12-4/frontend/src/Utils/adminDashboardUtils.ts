export const formatDate = (
  dateString: string,
  options?: Intl.DateTimeFormatOptions
) => {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };

  return new Date(dateString).toLocaleDateString(
    "ko-KR",
    options || defaultOptions
  );
};

export const getGenderDisplay = (sex: string): string => {
  return sex === "male" ? "남성" : "여성";
};

export const formatSurvivalProbability = (probability: number): string => {
  return `${Math.round(probability)}%`;
};

export const safeGet = function <T>(obj: any, path: string, defaultValue: T): T {
  return path.split(".").reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : defaultValue;
  }, obj);
};
