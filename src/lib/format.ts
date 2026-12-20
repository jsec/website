export const month = (date: Date | "Now") => {
  if (date === "Now") {
    return "now";
  }

  return date.toLocaleString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};
