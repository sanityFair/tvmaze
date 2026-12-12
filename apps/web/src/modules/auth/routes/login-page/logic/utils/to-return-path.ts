export const toReturnPath = (from: string | null): string =>
  from?.startsWith('/') && !from.startsWith('//') ? from : '/';
