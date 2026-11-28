const LIBS = '/libs/';
const LIB_INTERNALS = '/libs/[^/]+/.+';
const LIB_ENTRY = '/libs/[^/]+/index\\.ts$';
const MAX_LIB_DEPTH = 8;

module.exports = ({ WEB, rule }) => {
  const ownedLibsComment =
    'A nested libs/ is imported only by its owner and descendants (section 4).';
  const ownedLibsRules = Array.from({ length: MAX_LIB_DEPTH }, (_, index) => {
    const owner = '[^/]+/'.repeat(index + 1);
    const libsAtDepth = `${WEB}/${owner}libs/`;
    return [
      rule(
        'nested-libs-are-owned',
        ownedLibsComment,
        { path: `${WEB}/(${owner})` },
        { path: libsAtDepth, pathNot: `${WEB}/$1libs/` },
      ),
      rule(
        'nested-libs-are-owned',
        ownedLibsComment,
        { pathNot: `${WEB}/${owner}` },
        { path: libsAtDepth },
      ),
    ];
  }).flat();
  return [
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
    ...ownedLibsRules,
  ];
};
