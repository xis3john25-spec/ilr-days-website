import { full } from '../lib/llms';

export const GET = ({ site }) => new Response(full(site), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
