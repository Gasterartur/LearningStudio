import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'de'],
  defaultLocale: 'en',
  localePrefix: 'always' // always /en or /de
});
export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
