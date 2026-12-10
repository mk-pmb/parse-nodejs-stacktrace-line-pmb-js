'use strict';

const EX = {};

EX.lineNumDefault = '㏑'; /* U+33D1 squared ln:
  Straight-forward abbreviation, originally for natural logarithm,
  but in stack trace context the abuse is obvious. */

EX.fullEmoji = {
  // for rendering in clients with eager Unicode support, e.g. web browsers.
  name:     '🏷️',  // U+1F3F7 label
  alias:    '🎭️',  // U+1F3AD performing arts (masks)
  path:     '📁️',  // U+1F4C1 file folder
  lineno:   EX.lineNumDefault,
  column:   '📏️',  // U+1F4CF straight ruler
  unknown:  '❓',    // U+2753 red question mark
};

EX.miscTech = {
  // Symbols from the "Miscellaneous Technical" Unicode block.
  name:     '⌘️', // U+2318 place of interest sign
  alias:    '⎇',  // U+2387 alternative key symbol
  path:     '⌖',  // U+2316 position indicator
  lineno:   EX.lineNumDefault,
  column:   '⌾',  // U+233E apl fn.sym. circle jot: looks like archery target
  unknown:  '⌧',  // U+2327 x in a rectangle box
};




module.exports = EX;
