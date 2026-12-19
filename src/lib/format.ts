export const month = (date: Date | "Now") => {
  if (date === "Now") {
    return "now";
  }

  return date.toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
};

export const ymd = (date: Date) => date.toISOString().slice(0, 10);

export const readingTime = (body: string) => `${Math.max(1, Math.round(body.split(/\s+/).length / 220))} min`;
