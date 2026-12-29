/**
 * `npm run build`: compila o site para o lugar onde ele vai rodar.
 * - No Cloudflare (Workers Builds define WORKERS_CI=1): gera o pacote do Worker em .open-next.
 * - Na Vercel e no computador: `next build`, como sempre.
 */
import { spawnSync } from 'node:child_process';

const comando = process.env.WORKERS_CI === '1' ? 'opennextjs-cloudflare build' : 'next build';
const { status } = spawnSync(comando, { stdio: 'inherit', shell: true });
process.exit(status ?? 1);
