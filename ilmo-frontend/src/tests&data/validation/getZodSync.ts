let zodModule: typeof import('zod') | null = null

export async function loadZod() {
    if (!zodModule) {
      	zodModule = await import('zod')
    }
    return zodModule
}

export function getZodSync() {
    if (!zodModule) {
		return null; //for breaking execution if zod hasn't loaded yet
    }
    return zodModule
}
