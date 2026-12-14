import type { PageServerLoad } from './$types';
import { CDN_URL } from '$app/env/public';

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
    const endpoint = `${CDN_URL}/pages/safeguarding.md`;
    const md_req = await fetch(endpoint);

    return { md: await md_req.text(), href: endpoint };
};