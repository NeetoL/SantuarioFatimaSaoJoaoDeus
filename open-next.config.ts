import { defineCloudflareConfig } from '@opennextjs/cloudflare';

export default {
  ...defineCloudflareConfig(),
  // Direto no Next: `npm run build`, no Cloudflare, chama o OpenNext (scripts/compilar.mjs)
  buildCommand: 'npx next build',
};
