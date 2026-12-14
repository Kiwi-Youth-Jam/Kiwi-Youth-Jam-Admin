import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { sessionManager } from '#lib/server/sessionManager.ts';

export const load: PageServerLoad = async ({ url }) => {
    const invite = url.searchParams.get('invite') ?? null;

    if (!invite)
        error(418, 'Invalid invite');

    const session = await sessionManager.getSession(invite);

    if (!session)
        error(418, 'Invalid invite');

    return { email: session.user_id, firstname: session.firstname, lastname: session.lastname, invite: invite };
};