import { db } from '#lib/server/database/database.ts';
import { sessionManager } from '#lib/server/sessionManager.js';
import { redirect } from '@sveltejs/kit';
import { error } from '@sveltejs/kit';

export async function POST({ request, cookies }) {
    const post_data = await request.formData();

    const email = post_data.get('email');
    const firstname = post_data.get('firstname');
    const lastname = post_data.get('lastname');
    const invite = post_data.get('invite');
    const password = post_data.get('password');

    if (!invite || !await sessionManager.getSession(String(invite)))
        error(418, 'Invalid Invite');

    await db.addUser(String(firstname), String(lastname), String(email), String(password));
    redirect(303, '/');
}