
//2026-06-06T16:16:00.000Z -> 6.6. klo 16:00
//This function is fully robot code
export function formatFinnishDate(isoString: string): string {
  const date = new Date(isoString);

  // Convert to Finnish locale with Europe/Helsinki timezone
  const options: Intl.DateTimeFormatOptions = {
    timeZone: "Europe/Helsinki",
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };

  const parts = new Intl.DateTimeFormat("fi-FI", options)
    .formatToParts(date)
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {} as Record<string, string>);

  return `${parts.day}.${parts.month}. klo ${parts.hour}:${parts.minute}`;
}
