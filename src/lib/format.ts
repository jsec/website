export const month = (date: Date | "Now") =>
  date === "Now" ? "now" : date.toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export const ymd = (d: Date) => d.toISOString().slice(0, 10);

export const readingTime = (body: string) => `${Math.max(1, Math.round(body.split(/\s+/).length / 220))} min`;
