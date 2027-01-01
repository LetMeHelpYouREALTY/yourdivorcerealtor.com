import * as a11yAddonAnnotations from '@storybook/addon-a11y/preview';
import { setProjectAnnotations } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import messages from '@/locales/en.json';
import * as projectAnnotations from './preview';

// Apply Storybook + next-intl context for portable story tests in Vitest browser mode.
setProjectAnnotations([
  a11yAddonAnnotations,
  projectAnnotations,
  {
    decorators: [
      Story => (
        <NextIntlClientProvider locale="en" messages={messages} timeZone="America/Los_Angeles">
          <Story />
        </NextIntlClientProvider>
      ),
    ],
  },
]);
