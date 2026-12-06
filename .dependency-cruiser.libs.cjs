const LIBS = '/libs/';
const LIB_INTERNALS = '/libs/[^/]+/.+';
const LIB_ENTRY = '/libs/[^/]+/index\\.ts$';

module.exports = ({ WEB, rule }) => [
  rule(
    'libs-do-not-know-app',
    'A libs module implements contracts of Presenters and Tasks; it never imports them (section 4).',
    { path: LIBS },
    { path: [`${WEB}/(app|components|stores)/`, '\\.tsx$'], pathNot: LIBS },
  ),
  rule(
    'libs-core-is-framework-free',
    'core/ has no React or Nest and does not depend on adapters/ (section 4).',
    { path: '/libs/[^/]+/core/' },
    {
      path: [
        '(^|/)node_modules/(react|react-dom|react-router|@nestjs/[^/]+)/',
        '/libs/[^/]+/adapters/',
      ],
    },
  ),
  rule(
    'api-libs-do-not-know-features',
    'api libs serve feature modules and never import them.',
    { path: '^apps/api/src/libs/' },
    { path: '^apps/api/src/', pathNot: '^apps/api/src/libs/' },
  ),
  rule(
    'libs-are-imported-via-index',
    'Outside a libs module only its index.ts is imported (section 4).',
    { pathNot: LIB_INTERNALS },
    { path: LIB_INTERNALS, pathNot: LIB_ENTRY },
  ),
  rule(
    'libs-use-each-other-via-index',
    'libs modules depend on each other only through index.ts (section 4).',
    { path: '(.+/libs/[^/]+/)' },
    { path: LIB_INTERNALS, pathNot: ['$1', LIB_ENTRY] },
  ),
  rule(
    'libs-live-in-src',
    'libs integrate external systems into the project, not into a component: only src/libs/ (section 4).',
    {},
    { path: '^apps/(web|api)/src/.+/libs/' },
  ),
  rule(
    'analytics-sources',
    'Business events come from Tasks; useApp starts autocapture, the API lib knows nothing of analytics.',
    {
      path: `${WEB}/`,
      pathNot: ['/logic/tasks/', `${WEB}/app/logic/use-app\\.ts$`, '/libs/analytics/'],
    },
    { path: '/libs/analytics/' },
  ),
];
