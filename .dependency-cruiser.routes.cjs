module.exports = ({ WEB, rule }) => [
  rule(
    'route-modules-compose-only',
    'A *.route.ts imports only its component, child pages, its middleware and react-router (section 11).',
    { path: `${WEB}/(.+)/[^/]+\\.route\\.ts$` },
    {
      pathNot: [
        `${WEB}/$1/[^/]+\\.tsx$`,
        `${WEB}/$1/[^/]+/[^/]+\\.(tsx|route\\.ts)$`,
        `${WEB}/$1/logic/middleware/`,
        '(^|/)node_modules/react-router/',
      ],
    },
  ),
  rule(
    'route-modules-are-imported-by-routes',
    'Only a parent route module or app.router.ts imports a *.route.ts (section 11).',
    { pathNot: ['\\.route\\.ts$', `${WEB}/app/app\\.router\\.ts$`] },
    { path: `${WEB}/.+\\.route\\.ts$` },
  ),
  rule(
    'middleware-is-framework-free',
    'Route middleware reads stores and calls Tasks; no React, hooks or components (section 11).',
    { path: '/logic/middleware/' },
    { path: ['(^|/)node_modules/(react|react-dom)/', '\\.tsx$', '/use-[^/]+\\.ts$'] },
  ),
];
