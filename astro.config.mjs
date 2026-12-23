// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import llmsTxtExclude from './src/integrations/llms-txt-exclude.mjs';
import { FEEDBACK_URL, SITE_URL } from './src/site-config.mjs';

// The sitemap lists every page. Adding @astrojs/sitemap here stops Starlight
// adding its own.
const sitemapIntegration = sitemap();

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemapIntegration,
    starlight({
      title: 'Telekin',
      logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', replacesTitle: true },
      description: 'A memory your AIs share, and you own.',
      // llms.txt, llms-full.txt and llms-small.txt for AI tools. The feedback page
      // is a form, not docs: `exclude` drops it from llms-small.txt, and
      // llmsTxtExclude (below) from llms-full.txt.
      plugins: [starlightLinksValidator(), starlightLlmsTxt({ exclude: ['feedback'] })],
      customCss: ['./src/styles/theme.css', './src/styles/forms.css'],
      components: {
        SocialIcons: './src/components/HeaderLinks.astro',
        // Adds HeyCatch analytics and its consent banner to every page.
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        {
          label: 'Start here',
          items: [
            // Listed by hand so the overview comes first, then the "what is it" page
            // (which lives in Explanation), then setting up your account, then the
            // tutorials. Add new tutorials here.
            'start',
            { label: 'What is Telekin?', link: '/explanation/what-is-telekin/' },
            'start/set-up-your-account',
            'start/first-15-minutes',
            'start/from-your-documents',
          ],
        },
        {
          label: 'How-to guides',
          items: [
            { label: 'Connect your AI', items: [{ autogenerate: { directory: 'how-to/connect' } }] },
            { label: 'More guides', items: [{ autogenerate: { directory: 'how-to/guides' } }] },
          ],
        },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Explanation', items: [{ autogenerate: { directory: 'explanation' } }] },
        { label: 'FAQ', link: '/faq/' },
        { label: 'Send feedback', link: FEEDBACK_URL },
      ],
    }),
    llmsTxtExclude({ titles: ['Send feedback'] }),
  ],
});
