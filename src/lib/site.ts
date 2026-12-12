export const SITE_URL = "https://celesca.github.io";

const thaiDate = new Intl.DateTimeFormat("th-TH", { dateStyle: "long", timeZone: "Asia/Bangkok" });

/** "2026-12-06" → "6 ธันวาคม 2569" */
export function formatThaiDate(isoDate: string): string {
  return thaiDate.format(new Date(`${isoDate}T00:00:00+07:00`));
}
