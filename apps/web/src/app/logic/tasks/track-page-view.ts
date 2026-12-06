import { track } from '~/libs/analytics';

import { getPageName } from '../utils/get-page-name';

export const trackPageView = ({ pathname }: { pathname: string }): void => {
  const page = getPageName(pathname);
  if (page) track({ name: 'page.viewed', props: { page } });
};
