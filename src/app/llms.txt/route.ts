import { readFileSync } from 'node:fs';
import path from 'node:path';
import { profile } from '@/content/site';

export const dynamic = 'force-static';

// llms.txt lives in src/content/llms.txt. Lines that link to Upwork are left out
// while profile.upworkActive is false, so it matches the rest of the site.
export function GET() {
  const source = readFileSync(path.join(process.cwd(), 'src/content/llms.txt'), 'utf8');
  const text = profile.upworkActive
    ? source
    : source
        .split('\n')
        .filter((line) => !line.includes('upwork.com'))
        .join('\n');
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
