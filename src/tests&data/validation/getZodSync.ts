let zodModule: typeof import('zod') | null = null

export async function loadZod() {
  if (!zodModule) {
    zodModule = await import('zod')
  }
  return zodModule
}

export function getZodSync() {
  if (!zodModule) {
    throw new Error("Zod not loaded yet")
  }
  return zodModule
}
