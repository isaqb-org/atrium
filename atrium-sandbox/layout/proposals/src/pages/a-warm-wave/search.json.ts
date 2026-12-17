import { searchIndex } from '../../variants/a-warm/search-index';
export const GET = async () => new Response(JSON.stringify(await searchIndex()), { headers: { 'content-type': 'application/json' } });
