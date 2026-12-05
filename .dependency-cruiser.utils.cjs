module.exports = ({ WEB, rule }) => [
  rule(
    'utils-are-pure',
    'Utility functions take arguments and return results: no React, stores, Tasks or UI (section 5).',
    { path: '/logic/utils/' },
    {
      path: [
        '(^|/)node_modules/(react|react-dom|react-router|zustand)/',
        '\\.store\\.ts$',
        '/logic/tasks/',
        '/logic/use-[^/]+\\.ts$',
        '/libs/[^/]+/(adapters/)?use-[^/]+\\.ts$',
        `${WEB}/ui-kit/`,
      ],
      dependencyTypesNot: ['type-only'],
    },
  ),
  rule(
    'utils-only-in-logic',
    'The only utils directory is a component logic/utils/; shared helpers go to a libs module (section 5).',
    {},
    { path: `${WEB}/.*utils`, pathNot: [`${WEB}/.+/logic/utils/`, `${WEB}/ui-kit/utils\\.ts$`] },
  ),
];
