// -*- coding: utf-8, tab-width: 2 -*-

import test from 'p-tape';

import TU from './libTestUtil.mjs';

test('basics', async (t) => {
  TU.expectationsDict(t, {
    '[eval]:1:8': {
      name: '',
      alias: '',
      path: '[eval]',
      lineno: 1,
      column: 8,
    },
    '[eval]-wrapper:6:24': {
      name: '',
      alias: '',
      path: '[eval]-wrapper',
      lineno: 6,
      column: 24,
    },
    'Object.<anonymous> (…/node_modules/hello-world/index.js:42:7)': {
      name: 'Object.<anonymous>',
      alias: '',
      path: '…/node_modules/hello-world/index.js',
      lineno: 42,
      column: 7,
    },
    'Module._compile (node:internal/modules/cjs/loader:1830:14)': {
      name: 'Module._compile',
      alias: '',
      path: 'node:internal/modules/cjs/loader',
      lineno: 1830,
      column: 14,
    },
    'Object..js (node:internal/modules/cjs/loader:1961:10)': {
      name: 'Object..js',
      alias: '',
      path: 'node:internal/modules/cjs/loader',
      lineno: 1961,
      column: 10,
    },
    'Module.load (node:internal/modules/cjs/loader:1553:32)': {
      name: 'Module.load',
      alias: '',
      path: 'node:internal/modules/cjs/loader',
      lineno: 1553,
      column: 32,
    },
    '    at Module._load (node:internal/modules/cjs/loader:1355:12)': {
      name: 'Module._load',
      alias: '',
      path: 'node:internal/modules/cjs/loader',
      lineno: 1355,
      column: 12,
    },
    'at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)': {
      name: 'wrapModuleLoad',
      alias: '',
      path: 'node:internal/modules/cjs/loader',
      lineno: 255,
      column: 19,
    },
    'Module.exec…Point [as runMain] (node:internal/…/run_main:154:5)': {
      name: 'Module.exec…Point',
      alias: 'runMain',
      path: 'node:internal/…/run_main',
      lineno: 154,
      column: 5,
    },
    'node:internal/main/run_main_module:33:47': {
      name: '',
      alias: '',
      path: 'node:internal/main/run_main_module',
      lineno: 33,
      column: 47,
    },
  });
});
