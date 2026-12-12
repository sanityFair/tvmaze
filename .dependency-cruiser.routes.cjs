module.exports = ({ WEB, rule }) => [
  rule(
    'route-modules-compose-only',
    'A *.route.ts imports only its component, child route modules, its middleware and react-router (section 8).',
    { path: `${WEB}/(.+)/[^/]+\\.route\\.ts$` },
    {
      pathNot: [
        `${WEB}/$1/[^/]+\\.tsx$`,
        `${WEB}/(?:routes|.+/routes)/[^/]+/[^/]+\\.route\\.ts$`,
        `${WEB}/$1/logic/(middleware|actions|loaders)/`,
        `${WEB}/modules/[^/]+/middleware/`,
        '(^|/)node_modules/react-router/',
      ],
    },
  ),
  rule(
    'route-modules-are-imported-by-routes',
    'Only a parent route module or app.router.ts imports a *.route.ts (section 8).',
    { pathNot: ['\\.route\\.ts$', `${WEB}/app/app\\.router\\.ts$`] },
    { path: `${WEB}/.+\\.route\\.ts$` },
  ),
  rule(
    'route-internals-are-private',
    'Sibling routes share route definitions and outlet contracts. Screen internals belong to their route.',
    { path: `(${WEB}/(?:routes|.+/routes)/[^/]+/)` },
    { path: `${WEB}/(?:routes|.+/routes)/`, pathNot: ['$1', '\\.(route|outlet)\\.ts$'] },
  ),
  rule(
    'middleware-is-framework-free',
    'Route middleware reads stores and calls Tasks; no React, hooks or components (section 8).',
    { path: '/logic/middleware/' },
    { path: ['(^|/)node_modules/(react|react-dom)/', '\\.tsx$', '/use-[^/]+\\.ts$'] },
  ),
];
