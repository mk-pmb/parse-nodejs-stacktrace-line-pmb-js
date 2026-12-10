// -*- coding: utf-8, tab-width: 2 -*-

import parseStackLine from '../index.js';


const TU = {

  expectationsDict(tapeTestContext, expectations) {
    const keys = Object.keys(expectations);
    tapeTestContext.plan(keys.length);
    keys.forEach(function oneTest(line) {
      const parsed = parseStackLine(line);
      const expected = expectations[line];
      tapeTestContext.same(parsed, expected);
    });
  },


};


export default TU;
