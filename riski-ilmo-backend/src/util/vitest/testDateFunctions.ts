//Returns an ISO date string offset from now, so test dates never go stale.
//Same helper as ilmo-frontend/src/tests&data/testData/testDateFunctions.ts
export function addToCurrentDate(
    years = 0,
    months = 0,
    days = 0,
    hours = 0,
    minutes = 0,
    seconds = 0
): string {
    const d = new Date();

    d.setFullYear(d.getFullYear() + years);
    d.setMonth(d.getMonth() + months);
    d.setDate(d.getDate() + days);
    d.setHours(d.getHours() + hours);
    d.setMinutes(d.getMinutes() + minutes);
    d.setSeconds(d.getSeconds() + seconds);

    return d.toISOString();
}
