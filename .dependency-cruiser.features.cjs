module.exports = ({ WEB, rule }) => {
  const feature = `${WEB}/(?:features|.+/features)/[^/]+/`;
  const entry = `${feature}index\\.ts$`;

  return [
    rule(
      'features-have-a-public-entry',
      'Consumers outside features import only the public index.ts.',
      { pathNot: feature },
      { path: feature, pathNot: entry },
    ),
    rule(
      'features-use-public-entries',
      'A feature imports another feature only through its public index.ts.',
      { path: `(${feature})` },
      { path: feature, pathNot: ['$1', entry] },
    ),
    rule(
      'feature-internals-use-direct-imports',
      'A feature does not import its own public index.ts.',
      { path: `(${feature})` },
      { path: '$1index\\.ts$' },
    ),
  ];
};
