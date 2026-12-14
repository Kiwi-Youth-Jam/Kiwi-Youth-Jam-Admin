import { db } from '#lib/server/database/database.ts';

export async function GET({ request, cookies }) {
    return Response.json(await db.getUsers());
}