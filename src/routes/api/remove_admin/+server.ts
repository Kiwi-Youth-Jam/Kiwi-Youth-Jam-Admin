import { redirect } from '@sveltejs/kit';

export async function POST({ request, cookies }) {
    const post_data = await request.formData();
    const user_id = post_data.get('email');

    redirect(303, '/admins');
}