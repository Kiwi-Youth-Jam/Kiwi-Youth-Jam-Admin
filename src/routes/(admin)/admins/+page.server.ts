import type { PageServerLoad } from './$types';
import { db } from '#lib/server/database/database.ts';

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
    return { admins: await db.getUsers() };
};