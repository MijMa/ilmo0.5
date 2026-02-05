

export const createUTCDate = (refs: React.RefObject<HTMLInputElement | null>[]): string => {
    //2026-06-06T16:16:00.000Z
    return refs[2].current?.value + '-' + refs[1].current?.value + '-' + refs[0].current?.value +
     'T' + refs[3].current?.value + ':' + refs[4].current?.value + ':00.000Z'
}