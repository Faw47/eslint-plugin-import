'use strict';

const assert = require('assert');
const resolver = require('..');

describe('ES module URL suffixes', function () {
  const config = { moduleSystem: 'import' };

  it('resolves relative imports without their query or fragment', function () {
    ['./esm-query.js?raw', '../test/esm-query.js#part', './esm-query.js?v=1#part'].forEach(function (source) {
      assert.deepStrictEqual(resolver.resolve(source, __filename, config), { found: true, path: __filename });
    });
  });

  it('still rejects missing files and unknown packages', function () {
    ['./missing.js?raw', 'fs?raw', '#unknown'].forEach(function (source) {
      assert.deepStrictEqual(resolver.resolve(source, __filename, config), { found: false });
    });
  });

  it('keeps literal suffixes for require and unspecified module systems', function () {
    [{ moduleSystem: 'require' }, undefined].forEach(function (options) {
      assert.deepStrictEqual(resolver.resolve('./esm-query.js?raw', __filename, options), { found: false });
    });
  });
});
