//Returns a copy of base shifted by the given number of months (negative = past)
export const monthsFrom = (base: Date, months: number) => {
  const d = new Date(base);
  d.setMonth(d.getMonth() + months);
  return d;
};
