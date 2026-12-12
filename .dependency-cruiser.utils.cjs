module.exports = ({ WEB, rule }) => [
  rule(
    'utils-are-pure',
    'Utility functions take arguments and return results: no React, stores, Tasks or UI (section 5).',
    { path: `${WEB}/.+/utils/` },
    {
      path: [
        '(^|/)node_modules/(react|react-dom|react-router|zustand)/',
        '\\.store\\.ts$',
        '/tasks/',
        '/logic/use-[^/]+\\.ts$',
        '/libs/[^/]+/(adapters/)?use-[^/]+\\.ts$',
        `${WEB}/ui-kit/`,
      ],
      dependencyTypesNot: ['type-only'],
    },
  ),
  rule(
    'utils-have-an-owner',
    'Keep local utils in logic/ and shared utils with the domain, feature or flow that owns them.',
    {},
    {
      path: `${WEB}/(?:utils|.+/utils)(/|\\.ts$)`,
      pathNot: [
        `${WEB}/.+/logic/utils/`,
        `${WEB}.*/(features|flows|modules)/[^/]+/utils/`,
        `${WEB}/ui-kit/utils\\.ts$`,
      ],
    },
  ),
];
