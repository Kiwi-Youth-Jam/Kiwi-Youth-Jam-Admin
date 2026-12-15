import { redirect } from '@sveltejs/kit';
import { Resend } from 'resend';
import { sessionManager, Session } from '#lib/server/sessionManager.js';

import { RESEND_KEY, RESEND_ADDRESS } from '$app/env/private';
import { ROOT_URL } from '$app/env/public';

const resend = new Resend(RESEND_KEY);

export async function POST({ request, cookies }) {
    const post_data = await request.formData();

    const email = post_data.get('email');
    const firstname = post_data.get('firstname');
    const lastname = post_data.get('lastname');

    if (email && firstname && lastname) {
        const session = new Session(String(email), 15*60*1000, String(firstname), String(lastname));
        await resend.emails.send({
            from: RESEND_ADDRESS,
            to: [String(email)],
            subject: `Welcome to Kiwi Youth Jam ${String(firstname)} ${String(lastname)}`,
            html: `
<h1>Welcome to Kiwi Youth Jam ${String(firstname)} ${String(lastname)}</h1>

<a href="${ROOT_URL}/join?invite=${session.token}"><b>Click this bitch ass link to join the fucking admin panel</b></a>`,
        });

        await sessionManager.addSession(session);
    }

    redirect(303, '/admins');
}