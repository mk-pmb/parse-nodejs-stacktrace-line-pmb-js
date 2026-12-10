'use strict';

const EX = function parseStackLine(line) {
  if (!line) { return ''; }
  let buf = String(line).trim().replace(/^at /, '');
  const ln = {
    name: '',
    alias: '',
    path: '',
    lineno: 0,
    column: 0,
  };
  buf = buf.replace(/(?:\:\d+){1,2}(?=\u0029?$)/, function nums(s) {
    const p = s.split(':');
    ln.lineno = (+p[1] || 0);
    ln.column = (+p[2] || 0);
    return '';
  });

  const pathParens = EX.splitEndParen(buf, ' (', ')');
  if (pathParens) {
    buf = pathParens[0];
    ln.path = pathParens[1];
  } else {
    ln.path = buf;
    return ln;
  }

  const aliasBracket = EX.splitEndParen(buf, ' [as ', ']');
  if (aliasBracket) {
    buf = aliasBracket[0];
    ln.alias = aliasBracket[1];
  }

  if (buf.includes(' ')) {
    ln.unknown = buf;
    return ln;
  }

  ln.name = buf;
  return ln;
};


Object.assign(EX, {

  splitEndParen(buf, start, end) {
    if (!buf.endsWith(end)) { return false; }
    const idx = buf.lastIndexOf(start);
    if (idx < 0) { return false; }
    return [buf.slice(0, idx), buf.slice(idx + start.length, -end.length)];
  },


});








module.exports = EX;
