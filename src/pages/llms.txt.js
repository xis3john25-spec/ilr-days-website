import { summary } from '../lib/llms';

export const GET = ({ site }) => new Response(summary(site), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
