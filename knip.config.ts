import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  // Files to exclude from Knip analysis
  ignore: [
    'checkly.config.ts',
    'src/libs/I18n.ts',
    'src/types/I18n.ts',
    'src/utils/Helpers.ts',
    'tests/**/*.ts',
    // Pre-existing unused modules (failing on main before keyword pages)
    'src/components/ai/AIChatWidget.tsx',
    'src/components/DemoBanner.tsx',
    'src/components/sections/CommunitiesSection.tsx',
    'src/components/sections/HeroSection.tsx',
    'src/components/sections/LatestListings.tsx',
    'src/components/sections/PropertyCard.tsx',
    'src/components/sections/SellSection.tsx',
    'src/components/sections/StatsSection.tsx',
    'src/lib/ratelimit.ts',
    'src/libs/Arcjet.ts',
    'src/libs/DB.ts',
    'src/libs/Logger.ts',
    'src/utils/DBConnection.ts',
    'src/validations/CounterValidation.ts',
    '.storybook/vitest.setup.tsx',
  ],
  // Dependencies to ignore during analysis
  ignoreDependencies: [
    '@commitlint/types',
    '@clerk/types',
    'conventional-changelog-conventionalcommits',
    'vite',
    '@hookform/resolvers',
    '@logtape/logtape',
    '@upstash/ratelimit',
    'react-hook-form',
    'baseline-browser-mapping',
  ],
  // Binaries to ignore during analysis
  ignoreBinaries: [
    'production', // False positive raised with dotenv-cli
  ],
  ignoreUnresolved: [
    '.storybook/vitest.setup.tsx',
  ],
  ignoreIssues: {
    'src/lib/fonts.ts': ['exports', 'duplicates'],
    'src/lib/metadata.ts': ['exports', 'types'],
    'src/lib/related-links.ts': ['exports'],
    'src/lib/schema.ts': ['exports', 'types'],
    'src/lib/cloudflare-workers-ai.ts': ['types'],
    'src/lib/communities.ts': ['types'],
    'src/types/index.ts': ['types'],
  },
  compilers: {
    css: (text: string) => [...text.matchAll(/(?<=@)import[^;]+/g)].join('\n'),
  },
};

export default config;
