export const buildSignInPath = (returnPath: string): string =>
  `/login?from=${encodeURIComponent(returnPath)}`;
