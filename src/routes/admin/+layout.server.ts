import { requireAdmin } from '#lib/server/requireAdmin.ts'
import type { LayoutServerLoad } from './$types'

export const load: LayoutServerLoad = async ({ locals }) => {
    const { user } = await requireAdmin(locals)
    return { user }
}
